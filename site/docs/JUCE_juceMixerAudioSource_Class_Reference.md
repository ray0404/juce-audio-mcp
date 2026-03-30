- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MixerAudioSource](classjuce_1_1MixerAudioSource.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MixerAudioSource-members.html)

juce::MixerAudioSource Class Reference

## Detailed Description

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that mixes together the output of a set of other AudioSources.

Input sources can be added and removed while the mixer is running as long as their [prepareToPlay()](#aac3e221a834af62edd955e999093839d "Implementation of the AudioSource method.") and [releaseResources()](#afbf8581c5fc6df7df4e87c8310310d0c "Implementation of the AudioSource method.") methods are called before and after adding them to the mixer.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_MixerAudioSource.h](juce__MixerAudioSource_8h.html)

Inheritance diagram for juce::MixerAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MixerAudioSource](#a6581cf88871a813594e57323b37362df) () |
|  | Creates a [MixerAudioSource](classjuce_1_1MixerAudioSource.html "An AudioSource that mixes together the output of a set of other AudioSources."). |
|  | [~MixerAudioSource](#acae465ae1a91ab302a7b22050fb7cef7) () override |
|  | Destructor. |
| void | [addInputSource](#a9fd8811ab51c194430dca839f7b934e2) ([AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \*newInput, bool deleteWhenRemoved) |
|  | Adds an input source to the mixer. |
| void | [removeInputSource](#a270e47734b6743ed951ab2e846bb6ce9) ([AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \*input) |
|  | Removes an input source. |
| void | [removeAllInputs](#a7c0d72b67c07797a461f5699aad976e4) () |
|  | Removes all the input sources. |
| void | [prepareToPlay](#aac3e221a834af62edd955e999093839d) (int samplesPerBlockExpected, double sampleRate) override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [releaseResources](#afbf8581c5fc6df7df4e87c8310310d0c) () override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [getNextAudioBlock](#a4eb7253b5cf7f389fc1f6df5a8df1dca) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &) override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| Public Member Functions inherited from [juce::AudioSource](classjuce_1_1AudioSource.html) | |
| virtual | [~AudioSource](classjuce_1_1AudioSource.html#a7b46d64fd02b8895937520d76faa0292) ()=default |
|  | Destructor. |

|  |  |
| --- | --- |
| Additional Inherited Members | |
| Protected Member Functions inherited from [juce::AudioSource](classjuce_1_1AudioSource.html) | |
|  | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) ()=default |
|  | Creates an [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio."). |

## Constructors and Destructors

## [◆](#a6581cf88871a813594e57323b37362df)MixerAudioSource()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::MixerAudioSource::MixerAudioSource | ( |  | ) |  |

Creates a [MixerAudioSource](classjuce_1_1MixerAudioSource.html "An AudioSource that mixes together the output of a set of other AudioSources.").

Referenced by [getNextAudioBlock()](#a4eb7253b5cf7f389fc1f6df5a8df1dca).

## [◆](#acae465ae1a91ab302a7b22050fb7cef7)~MixerAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MixerAudioSource::~MixerAudioSource | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#a9fd8811ab51c194430dca839f7b934e2)addInputSource()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MixerAudioSource::addInputSource | ( | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \* | *newInput*, |
|  |  | bool | *deleteWhenRemoved* ) |

Adds an input source to the mixer.

If the mixer is running you'll need to make sure that the input source is ready to play by calling its [prepareToPlay()](#aac3e221a834af62edd955e999093839d "Implementation of the AudioSource method.") method before adding it. If the mixer is stopped, then its input sources will be automatically prepared when the mixer's [prepareToPlay()](#aac3e221a834af62edd955e999093839d "Implementation of the AudioSource method.") method is called.

Parameters
:   |  |  |
    | --- | --- |
    | newInput | the source to add to the mixer |
    | deleteWhenRemoved | if true, then this source will be deleted when no longer needed by the mixer. |

References [juce::AudioSource::AudioSource()](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6).

## [◆](#a270e47734b6743ed951ab2e846bb6ce9)removeInputSource()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MixerAudioSource::removeInputSource | ( | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \* | *input* | ) |  |

Removes an input source.

If the source was added by calling [addInputSource()](#a9fd8811ab51c194430dca839f7b934e2 "Adds an input source to the mixer.") with the deleteWhenRemoved flag set, it will be deleted by this method.

References [juce::AudioSource::AudioSource()](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6).

## [◆](#a7c0d72b67c07797a461f5699aad976e4)removeAllInputs()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MixerAudioSource::removeAllInputs | ( |  | ) |  |

Removes all the input sources.

Any sources which were added by calling [addInputSource()](#a9fd8811ab51c194430dca839f7b934e2 "Adds an input source to the mixer.") with the deleteWhenRemoved flag set will be deleted by this method.

## [◆](#aac3e221a834af62edd955e999093839d)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MixerAudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

This will call [prepareToPlay()](#aac3e221a834af62edd955e999093839d "Implementation of the AudioSource method.") on all its input sources.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e).

## [◆](#afbf8581c5fc6df7df4e87c8310310d0c)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MixerAudioSource::releaseResources | ( |  | ) |  | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

This will call [releaseResources()](#afbf8581c5fc6df7df4e87c8310310d0c "Implementation of the AudioSource method.") on all its input sources.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768).

## [◆](#a4eb7253b5cf7f389fc1f6df5a8df1dca)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MixerAudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & |  | ) |  | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d).

References [MixerAudioSource()](#a6581cf88871a813594e57323b37362df).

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