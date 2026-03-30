- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MemoryAudioSource](classjuce_1_1MemoryAudioSource.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MemoryAudioSource-members.html)

juce::MemoryAudioSource Class Reference

## Detailed Description

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") which takes some float audio data as an input.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_MemoryAudioSource.h](juce__MemoryAudioSource_8h.html)

Inheritance diagram for juce::MemoryAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MemoryAudioSource](#a3c65e6c53c48dbd9e7f738987055d504) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > &audioBuffer, bool copyMemory, bool shouldLoop=false) |
|  | Creates a [MemoryAudioSource](classjuce_1_1MemoryAudioSource.html "An AudioSource which takes some float audio data as an input.") by providing an audio buffer. |
| void | [prepareToPlay](#a71d9391efe68cb716adfff6d311d403a) (int samplesPerBlockExpected, double sampleRate) override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [releaseResources](#afa734baf9bdb76bb1c8fe6d7d52e8b1d) () override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [getNextAudioBlock](#af8bde42714b20126f3ba9ac3d51f5176) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &bufferToFill) override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [setNextReadPosition](#a4148a55f57ab5a095742b293f9159187) ([int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) newPosition) override |
|  | Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | [getNextReadPosition](#a19533f105f7d3b030213a732a184ea6b) () const override |
|  | Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | [getTotalLength](#a4310bb9fcdeb76ccef22b858ff91043b) () const override |
|  | Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| bool | [isLooping](#a111791152b61026b1b63a6b5e7c0fc31) () const override |
|  | Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| void | [setLooping](#ad0996f43dbd3adae4fbcec8ae82c68c3) (bool shouldLoop) override |
|  | Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| Public Member Functions inherited from [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html) | |
|  | [~PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a57335aa9b241d923f87ad27eea7ac0ee) () override=default |
|  | Destructor. |
| Public Member Functions inherited from [juce::AudioSource](classjuce_1_1AudioSource.html) | |
| virtual | [~AudioSource](classjuce_1_1AudioSource.html#a7b46d64fd02b8895937520d76faa0292) ()=default |
|  | Destructor. |

|  |  |
| --- | --- |
| Additional Inherited Members | |
| Protected Member Functions inherited from [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html) | |
|  | [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a1b79f74e8c093760b046aabe96fbf2a5) ()=default |
|  | Creates the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned."). |
| Protected Member Functions inherited from [juce::AudioSource](classjuce_1_1AudioSource.html) | |
|  | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) ()=default |
|  | Creates an [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio."). |

## Constructors and Destructors

## [◆](#a3c65e6c53c48dbd9e7f738987055d504)MemoryAudioSource()

|  |  |  |  |
| --- | --- | --- | --- |
| juce::MemoryAudioSource::MemoryAudioSource | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > & | *audioBuffer*, |
|  |  | bool | *copyMemory*, |
|  |  | bool | *shouldLoop* = false ) |

Creates a [MemoryAudioSource](classjuce_1_1MemoryAudioSource.html "An AudioSource which takes some float audio data as an input.") by providing an audio buffer.

If copyMemory is true then the buffer will be copied into an internal buffer which will be owned by the [MemoryAudioSource](classjuce_1_1MemoryAudioSource.html "An AudioSource which takes some float audio data as an input."). If copyMemory is false, then you must ensure that the lifetime of the audio buffer is at least as long as the [MemoryAudioSource](classjuce_1_1MemoryAudioSource.html "An AudioSource which takes some float audio data as an input.").

Referenced by [setLooping()](#ad0996f43dbd3adae4fbcec8ae82c68c3).

## Member Functions

## [◆](#a71d9391efe68cb716adfff6d311d403a)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MemoryAudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e).

## [◆](#afa734baf9bdb76bb1c8fe6d7d52e8b1d)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MemoryAudioSource::releaseResources | ( |  | ) |  | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768).

## [◆](#af8bde42714b20126f3ba9ac3d51f5176)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MemoryAudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & | *bufferToFill* | ) |  | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d).

## [◆](#a4148a55f57ab5a095742b293f9159187)setNextReadPosition()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MemoryAudioSource::setNextReadPosition | ( | [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | *newPosition* | ) |  | | overridevirtual |

Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Implements [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a977a5aea85db94574b5f2562858ddcd7).

## [◆](#a19533f105f7d3b030213a732a184ea6b)getNextReadPosition()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) juce::MemoryAudioSource::getNextReadPosition | ( |  | ) | const | | overridevirtual |

Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Implements [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a2cec0d2b27406de6e1e171c92163f8e1).

## [◆](#a4310bb9fcdeb76ccef22b858ff91043b)getTotalLength()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) juce::MemoryAudioSource::getTotalLength | ( |  | ) | const | | overridevirtual |

Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Implements [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a5565dadf1a33eda05c6e0a676b41f8f6).

## [◆](#a111791152b61026b1b63a6b5e7c0fc31)isLooping()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MemoryAudioSource::isLooping | ( |  | ) | const | | overridevirtual |

Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Implements [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a083b2d06f15212e66c68b37b43585a2a).

## [◆](#ad0996f43dbd3adae4fbcec8ae82c68c3)setLooping()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MemoryAudioSource::setLooping | ( | bool | *shouldLoop* | ) |  | | overridevirtual |

Implementation of the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Reimplemented from [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a2d9c1cf8e3f2d6385d396eb9a5cdb743).

References [MemoryAudioSource()](#a3c65e6c53c48dbd9e7f738987055d504).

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