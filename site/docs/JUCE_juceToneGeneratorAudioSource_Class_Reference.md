- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [ToneGeneratorAudioSource](classjuce_1_1ToneGeneratorAudioSource.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1ToneGeneratorAudioSource-members.html)

juce::ToneGeneratorAudioSource Class Reference

## Detailed Description

A simple [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that generates a sine wave.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_ToneGeneratorAudioSource.h](juce__ToneGeneratorAudioSource_8h.html)

Inheritance diagram for juce::ToneGeneratorAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [ToneGeneratorAudioSource](#a68d04b6e755bc32f2689f7d256df906b) () |
|  | Creates a [ToneGeneratorAudioSource](classjuce_1_1ToneGeneratorAudioSource.html "A simple AudioSource that generates a sine wave."). |
|  | [~ToneGeneratorAudioSource](#ad44ff84f9fa2aa4c13b9e8a7acb482dd) () override |
|  | Destructor. |
| void | [setAmplitude](#acd3686234ee240a97fffc7258d6ab1ca) (float newAmplitude) |
|  | Sets the signal's amplitude. |
| void | [setFrequency](#a4104c106fadce1c720af0ef594f97294) (double newFrequencyHz) |
|  | Sets the signal's frequency. |
| void | [prepareToPlay](#a01e6737742098e37abb850c7943af4b5) (int samplesPerBlockExpected, double sampleRate) override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [releaseResources](#a05f6aba4988a82fa23f1f67566cbc51f) () override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [getNextAudioBlock](#a68fc5635bc1d7af97a8d9329c63899ee) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &) override |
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

## [◆](#a68d04b6e755bc32f2689f7d256df906b)ToneGeneratorAudioSource()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::ToneGeneratorAudioSource::ToneGeneratorAudioSource | ( |  | ) |  |

Creates a [ToneGeneratorAudioSource](classjuce_1_1ToneGeneratorAudioSource.html "A simple AudioSource that generates a sine wave.").

Referenced by [getNextAudioBlock()](#a68fc5635bc1d7af97a8d9329c63899ee).

## [◆](#ad44ff84f9fa2aa4c13b9e8a7acb482dd)~ToneGeneratorAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::ToneGeneratorAudioSource::~ToneGeneratorAudioSource | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#acd3686234ee240a97fffc7258d6ab1ca)setAmplitude()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::ToneGeneratorAudioSource::setAmplitude | ( | float | *newAmplitude* | ) |  |

Sets the signal's amplitude.

## [◆](#a4104c106fadce1c720af0ef594f97294)setFrequency()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::ToneGeneratorAudioSource::setFrequency | ( | double | *newFrequencyHz* | ) |  |

Sets the signal's frequency.

## [◆](#a01e6737742098e37abb850c7943af4b5)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::ToneGeneratorAudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e).

## [◆](#a05f6aba4988a82fa23f1f67566cbc51f)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::ToneGeneratorAudioSource::releaseResources | ( |  | ) |  | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768).

## [◆](#a68fc5635bc1d7af97a8d9329c63899ee)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ToneGeneratorAudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & |  | ) |  | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d).

References [ToneGeneratorAudioSource()](#a68d04b6e755bc32f2689f7d256df906b).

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