- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [SynthesiserSound](classjuce_1_1SynthesiserSound.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[List of all members](classjuce_1_1SynthesiserSound-members.html)

juce::SynthesiserSound Class Referenceabstract

## Detailed Description

Describes one of the sounds that a [Synthesiser](classjuce_1_1Synthesiser.html "Base class for a musical device that can play sounds.") can play.

A synthesiser can contain one or more sounds, and a sound can choose which midi notes and channels can trigger it.

The [SynthesiserSound](classjuce_1_1SynthesiserSound.html "Describes one of the sounds that a Synthesiser can play.") is a passive class that just describes what the sound is - the actual audio rendering for a sound is done by a [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html "Represents a voice that a Synthesiser can use to play a SynthesiserSound."). This allows more than one [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html "Represents a voice that a Synthesiser can use to play a SynthesiserSound.") to play the same sound at the same time.

See also
:   [Synthesiser](classjuce_1_1Synthesiser.html "Base class for a musical device that can play sounds."), [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html "Represents a voice that a Synthesiser can use to play a SynthesiserSound.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/synthesisers/[juce\_Synthesiser.h](juce__Synthesiser_8h.html)

Inheritance diagram for juce::SynthesiserSound:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Types | |
| using | [Ptr](#acad1bcca9aa181155e8c4a13733496d7) = [ReferenceCountedObjectPtr](classjuce_1_1ReferenceCountedObjectPtr.html)<[SynthesiserSound](#a7f8d283f94927d91f2afb48eb9d76f21)> |
|  | The class is reference-counted, so this is a handy pointer class for it. |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [~SynthesiserSound](#a4ee04e35b1f21ed35dcfc9902276b27c) () override |
|  | Destructor. |
| virtual bool | [appliesToNote](#ae7e09a8fd27734778797a6ff0435a655) (int midiNoteNumber)=0 |
|  | Returns true if this sound should be played when a given midi note is pressed. |
| virtual bool | [appliesToChannel](#af2790787948781ac5fe085c64d7e5558) (int midiChannel)=0 |
|  | Returns true if the sound should be triggered by midi events on a given channel. |
| Public Member Functions inherited from [juce::ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html) | |
| void | [incReferenceCount](classjuce_1_1ReferenceCountedObject.html#a9f380c7c79abab79a6ca502cf64a0a81) () noexcept |
|  | Increments the object's reference count. |
| void | [decReferenceCount](classjuce_1_1ReferenceCountedObject.html#ac21505aebadb6d5102ca3b647a6207d9) () noexcept |
|  | Decreases the object's reference count. |
| bool | [decReferenceCountWithoutDeleting](classjuce_1_1ReferenceCountedObject.html#a7adfd1c2f41a9f0dc65d3832e3c781e0) () noexcept |
|  | Decreases the object's reference count. |
| int | [getReferenceCount](classjuce_1_1ReferenceCountedObject.html#ab1f2cdce01f4ecb92c3b796dac4a8305) () const noexcept |
|  | Returns the object's current reference count. |

|  |  |
| --- | --- |
| Protected Member Functions | |
|  | [SynthesiserSound](#a7f8d283f94927d91f2afb48eb9d76f21) () |
| Protected Member Functions inherited from [juce::ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html) | |
|  | [ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html#a90e13991de487b215d6816affa172650) ()=default |
|  | Creates the reference-counted object (with an initial ref count of zero). |
|  | [ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html#a03e1de1d8d030667cb51ba36753833ae) (const ReferenceCountedObject &) noexcept |
|  | Copying from another object does not affect this one's reference-count. |
|  | [ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html#a25bf95629c94155ada873a25740e1fb4) (ReferenceCountedObject &&) noexcept |
|  | Copying from another object does not affect this one's reference-count. |
| [ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html#a90e13991de487b215d6816affa172650) & | [operator=](classjuce_1_1ReferenceCountedObject.html#a37873bf09d19c2500437681704534281) (const [ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html#a90e13991de487b215d6816affa172650) &) noexcept |
|  | Copying from another object does not affect this one's reference-count. |
| [ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html#a90e13991de487b215d6816affa172650) & | [operator=](classjuce_1_1ReferenceCountedObject.html#aa43ee7cb249402eefeab12bf150d1656) ([ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html#a90e13991de487b215d6816affa172650) &&) noexcept |
|  | Copying from another object does not affect this one's reference-count. |
| virtual | [~ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html#afd5de6028d0e3d88eb0d04cbb9856650) () |
|  | Destructor. |
| void | [resetReferenceCount](classjuce_1_1ReferenceCountedObject.html#a2b9c770564582cef0b8c92c1a8818872) () noexcept |
|  | Resets the reference count to zero without deleting the object. |

## Member Typedef Documentation

## [◆](#acad1bcca9aa181155e8c4a13733496d7)Ptr

|  |
| --- |
| using [juce::SynthesiserSound::Ptr](#acad1bcca9aa181155e8c4a13733496d7) = [ReferenceCountedObjectPtr](classjuce_1_1ReferenceCountedObjectPtr.html)<[SynthesiserSound](#a7f8d283f94927d91f2afb48eb9d76f21)> |

The class is reference-counted, so this is a handy pointer class for it.

## Constructors and Destructors

## [◆](#a7f8d283f94927d91f2afb48eb9d76f21)SynthesiserSound()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::SynthesiserSound::SynthesiserSound | ( |  | ) |  | | protected |

## [◆](#a4ee04e35b1f21ed35dcfc9902276b27c)~SynthesiserSound()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::SynthesiserSound::~SynthesiserSound | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#ae7e09a8fd27734778797a6ff0435a655)appliesToNote()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual bool juce::SynthesiserSound::appliesToNote | ( | int | *midiNoteNumber* | ) |  | | pure virtual |

Returns true if this sound should be played when a given midi note is pressed.

The [Synthesiser](classjuce_1_1Synthesiser.html "Base class for a musical device that can play sounds.") will use this information when deciding which sounds to trigger for a given note.

Implemented in [juce::SamplerSound](classjuce_1_1SamplerSound.html#a999548765a25f51af48a117718636757).

## [◆](#af2790787948781ac5fe085c64d7e5558)appliesToChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual bool juce::SynthesiserSound::appliesToChannel | ( | int | *midiChannel* | ) |  | | pure virtual |

Returns true if the sound should be triggered by midi events on a given channel.

The [Synthesiser](classjuce_1_1Synthesiser.html "Base class for a musical device that can play sounds.") will use this information when deciding which sounds to trigger for a given note.

Implemented in [juce::SamplerSound](classjuce_1_1SamplerSound.html#a457de616657d53be60aa7e0885878f3c).

### Purchase

[Get JUCE](https://juce.com/get-juce/)

### Discover

[What's New in JUCE](https://juce.com/juce/whats-new/)[Features](https://juce.com/juce/features/)

### Learn

[Documentaion](https://juce.com/learn/documentation/)[Tutorials](https://juce.com/learn/tutorials/)[Made with JUCE](https://juce.com/stories/)[Resources](https://juce.com/resources/)

### Support

[JUCE Forum](https://forum.juce.com/)[Newsletter](https://juce.com/newsletter)[Archive](https://juce.com/archive/)

### About

[Contact Us](https://juce.com/contact-us/)[JUCE Legal](https://juce.com/juce-legal/)[JUCE Licensing FAQ](https://juce.com/get-juce)

### Events

[Audio Developer Conference](https://audio.dev)

Â© Raw Material Software Limited