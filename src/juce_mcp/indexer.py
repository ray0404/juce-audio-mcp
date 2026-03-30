"""JUCE documentation indexer and parser."""

import os
import re
import json
from pathlib import Path
from typing import Optional
from dataclasses import dataclass, field, asdict
from bs4 import BeautifulSoup


@dataclass
class JuceClass:
    """Represents a JUCE class."""
    name: str
    full_name: str
    module: str
    href: str
    description: str = ""
    methods: list[str] = field(default_factory=list)
    base_classes: list[str] = field(default_factory=list)
    
    def to_dict(self) -> dict:
        return asdict(self)


@dataclass  
class JuceModule:
    """Represents a JUCE module."""
    name: str
    full_name: str
    description: str
    href: str
    classes: list[str] = field(default_factory=list)
    
    def to_dict(self) -> dict:
        return asdict(self)


class JuceDocumentationIndex:
    """Index for JUCE documentation with search capabilities."""
    
    def __init__(self, site_dir: Optional[str] = None, juce_repo: Optional[str] = None):
        self.site_dir = Path(site_dir) if site_dir else Path(__file__).parent.parent.parent.parent / "site" / "master"
        self.juce_repo = Path(juce_repo) if juce_repo else Path(__file__).parent.parent.parent.parent / "JUCE"
        self.modules_dir = self.juce_repo / "modules"
        
        self.classes: dict[str, JuceClass] = {}
        self.modules: dict[str, JuceModule] = {}
        self.class_index: dict[str, list[str]] = {}  # letter -> class names
        self._class_pattern = re.compile(r'classjuce_\d+_(\w+)\.html')
        self._namespace_pattern = re.compile(r'namespacejuce(?:_\d+)?')
        
    def index_classes_html(self, html_path: Path) -> None:
        """Index class names from HTML file."""
        try:
            with open(html_path, 'r', encoding='utf-8', errors='ignore') as f:
                soup = BeautifulSoup(f.read(), 'lxml')
            
            for link in soup.find_all('a', class_='el'):
                href = link.get('href', '')
                if href.endswith('.html') and 'classjuce' in href:
                    class_name = href.replace('.html', '').split('_1_')[-1]
                    full_name = href.replace('.html', '').replace('_1_', '::').replace('_', '::')
                    full_name = self._clean_class_name(full_name)
                    
                    if class_name and class_name not in self.classes:
                        letter = class_name[0].upper()
                        if letter not in self.class_index:
                            self.class_index[letter] = []
                        self.class_index[letter].append(class_name)
                        
                        self.classes[class_name] = JuceClass(
                            name=class_name,
                            full_name=full_name,
                            module=self._guess_module(class_name),
                            href=href
                        )
        except Exception as e:
            print(f"Error indexing {html_path}: {e}")
    
    def _clean_class_name(self, name: str) -> str:
        """Clean up class name formatting."""
        name = name.replace('_1_', '::')
        name = re.sub(r'_\d+_', '::', name)
        return name
    
    def _guess_module(self, class_name: str) -> str:
        """Guess which module a class belongs to."""
        module_indicators = {
            'AudioProcessor': 'juce_audio_processors',
            'AudioBuffer': 'juce_audio_basics',
            'Midi': 'juce_audio_basics',
            'Component': 'juce_gui_basics',
            'DSP': 'juce_dsp',
            'dsp': 'juce_dsp',
            'File': 'juce_core',
            'String': 'juce_core',
            'ValueTree': 'juce_data_structures',
            'OpenGL': 'juce_opengl',
            'Plugin': 'juce_audio_plugin_client',
        }
        for indicator, module in module_indicators.items():
            if indicator in class_name:
                return module
        return 'juce_core'
    
    def index_from_classes_html(self) -> None:
        """Index classes from the main classes.html file."""
        classes_html = self.site_dir / "classes.html"
        if classes_html.exists():
            self.index_classes_html(classes_html)
    
    def scan_juce_modules(self) -> None:
        """Scan JUCE modules directory for module information."""
        if not self.modules_dir.exists():
            return
            
        for module_path in self.modules_dir.iterdir():
            if module_path.is_dir() and module_path.name.startswith('juce_'):
                module_name = module_path.name
                
                desc_path = module_path / "README.md"
                description = ""
                if desc_path.exists():
                    with open(desc_path, 'r', encoding='utf-8', errors='ignore') as f:
                        content = f.read()
                        description = content.split('\n')[0] if content else module_name
                
                module_key = module_name.replace('juce_', '')
                self.modules[module_key] = JuceModule(
                    name=module_key,
                    full_name=module_name,
                    description=description,
                    href=f"namespace{module_name}.html"
                )
    
    def search_classes(self, query: str, limit: int = 20) -> list[dict]:
        """Search for classes matching a query."""
        query_lower = query.lower()
        results = []
        
        for name, cls in self.classes.items():
            if query_lower in name.lower():
                results.append(cls.to_dict())
                if len(results) >= limit:
                    break
        
        if not results:
            for name, cls in self.classes.items():
                if query_lower in cls.full_name.lower():
                    results.append(cls.to_dict())
                    if len(results) >= limit:
                        break
        
        return results
    
    def get_class(self, name: str) -> Optional[dict]:
        """Get a specific class by name."""
        cls = self.classes.get(name)
        return cls.to_dict() if cls else None
    
    def get_all_classes(self) -> list[str]:
        """Get all indexed class names."""
        return list(self.classes.keys())
    
    def get_modules(self) -> list[dict]:
        """Get all modules."""
        return [m.to_dict() for m in self.modules.values()]
    
    def get_classes_by_letter(self, letter: str) -> list[str]:
        """Get classes starting with a letter."""
        return self.class_index.get(letter.upper(), [])
    
    def build_index(self) -> dict:
        """Build and return the complete index."""
        self.index_from_classes_html()
        self.scan_juce_modules()
        
        return {
            'total_classes': len(self.classes),
            'total_modules': len(self.modules),
            'letters': list(self.class_index.keys()),
            'modules': [m.name for m in self.modules.values()]
        }


# Global index instance
_index: Optional[JuceDocumentationIndex] = None


def get_index() -> JuceDocumentationIndex:
    """Get or create the global index."""
    global _index
    if _index is None:
        _index = JuceDocumentationIndex()
        _index.build_index()
    return _index