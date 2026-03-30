- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [ChannelRemappingAudioSource](classjuce_1_1ChannelRemappingAudioSource.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1ChannelRemappingAudioSource-members.html)

juce::ChannelRemappingAudioSource Class Reference

## Detailed Description

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that takes the audio from another source, and re-maps its input and output channels to a different arrangement.

You can use this to increase or decrease the number of channels that an audio source uses, or to re-order those channels.

Call the reset() method before using it to set up a default mapping, and then the [setInputChannelMapping()](#af85fb5b68563fd8ea8001aa47786be83 "Creates an input channel mapping.") and [setOutputChannelMapping()](#a0f98615887e497b9d423cc7f49d639d4 "Creates an output channel mapping.") methods to create an appropriate mapping, otherwise no channels will be connected and it'll produce silence.

See also
:   [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_ChannelRemappingAudioSource.h](juce__ChannelRemappingAudioSource_8h.html)

Inheritance diagram for juce::ChannelRemappingAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [ChannelRemappingAudioSource](#acc93c6c16562c9d845fd240fe0f28efc) ([AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \*source, bool deleteSourceWhenDeleted) |
|  | Creates a remapping source that will pass on audio from the given input. |
|  | [~ChannelRemappingAudioSource](#a30da257593555753eea3a86209d9f83b) () override |
|  | Destructor. |
| void | [setNumberOfChannelsToProduce](#a537cf88e44e6d45638e41251a0384eeb) (int requiredNumberOfChannels) |
|  | Specifies a number of channels that this audio source must produce from its [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.") callback. |
| void | [clearAllMappings](#a9b48fd88332483218398d6c9c260f652) () |
|  | Clears any mapped channels. |
| void | [setInputChannelMapping](#af85fb5b68563fd8ea8001aa47786be83) (int destChannelIndex, int sourceChannelIndex) |
|  | Creates an input channel mapping. |
| void | [setOutputChannelMapping](#a0f98615887e497b9d423cc7f49d639d4) (int sourceChannelIndex, int destChannelIndex) |
|  | Creates an output channel mapping. |
| int | [getRemappedInputChannel](#aa47c6a04efb1376936572f7c0ebb59bc) (int inputChannelIndex) const |
|  | Returns the channel from our input that will be sent to channel inputChannelIndex of our input audio source. |
| int | [getRemappedOutputChannel](#aa8e9889a93d7b7c7a45db2f6ffce3da2) (int outputChannelIndex) const |
|  | Returns the output channel to which channel outputChannelIndex of our input audio source will be sent to. |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > | [createXml](#ad65d96da48c7bc8a0fef37e565762558) () const |
|  | Returns an XML object to encapsulate the state of the mappings. |
| void | [restoreFromXml](#a8fdc9797d693432f9c0d378d76334a61) (const [XmlElement](classjuce_1_1XmlElement.html) &) |
|  | Restores the mappings from an XML object created by createXML(). |
| void | [prepareToPlay](#a38d33d10340f16ecfcaf879df90c46c4) (int samplesPerBlockExpected, double sampleRate) override |
|  | Tells the source to prepare for playing. |
| void | [releaseResources](#aa336f50ec5b88c52733a7c0f8ce1cf62) () override |
|  | Allows the source to release anything it no longer needs after playback has stopped. |
| void | [getNextAudioBlock](#a2754178538f60806c48fcbb3ce070a75) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &) override |
|  | Called repeatedly to fetch subsequent blocks of audio data. |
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

## [◆](#acc93c6c16562c9d845fd240fe0f28efc)ChannelRemappingAudioSource()

|  |  |  |  |
| --- | --- | --- | --- |
| juce::ChannelRemappingAudioSource::ChannelRemappingAudioSource | ( | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \* | *source*, |
|  |  | bool | *deleteSourceWhenDeleted* ) |

Creates a remapping source that will pass on audio from the given input.

Parameters
:   |  |  |
    | --- | --- |
    | source | the input source to use. Make sure that this doesn't get deleted before the [ChannelRemappingAudioSource](classjuce_1_1ChannelRemappingAudioSource.html "An AudioSource that takes the audio from another source, and re-maps its input and output channels to...") object |
    | deleteSourceWhenDeleted | if true, the input source will be deleted when this object is deleted, if false, the caller is responsible for its deletion |

References [juce::AudioSource::AudioSource()](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6).

Referenced by [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75).

## [◆](#a30da257593555753eea3a86209d9f83b)~ChannelRemappingAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::ChannelRemappingAudioSource::~ChannelRemappingAudioSource | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#a537cf88e44e6d45638e41251a0384eeb)setNumberOfChannelsToProduce()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::ChannelRemappingAudioSource::setNumberOfChannelsToProduce | ( | int | *requiredNumberOfChannels* | ) |  |

Specifies a number of channels that this audio source must produce from its [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.") callback.

## [◆](#a9b48fd88332483218398d6c9c260f652)clearAllMappings()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::ChannelRemappingAudioSource::clearAllMappings | ( |  | ) |  |

Clears any mapped channels.

After this, no channels are mapped, so this object will produce silence. Create some mappings with [setInputChannelMapping()](#af85fb5b68563fd8ea8001aa47786be83 "Creates an input channel mapping.") and [setOutputChannelMapping()](#a0f98615887e497b9d423cc7f49d639d4 "Creates an output channel mapping.").

## [◆](#af85fb5b68563fd8ea8001aa47786be83)setInputChannelMapping()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::ChannelRemappingAudioSource::setInputChannelMapping | ( | int | *destChannelIndex*, |
|  |  | int | *sourceChannelIndex* ) |

Creates an input channel mapping.

When the [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.") method is called, the data in channel sourceChannelIndex of the incoming data will be sent to destChannelIndex of our input source.

Parameters
:   |  |  |
    | --- | --- |
    | destChannelIndex | the index of an input channel in our input audio source (i.e. the source specified when this object was created). |
    | sourceChannelIndex | the index of the input channel in the incoming audio data buffer during our [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.") callback |

## [◆](#a0f98615887e497b9d423cc7f49d639d4)setOutputChannelMapping()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::ChannelRemappingAudioSource::setOutputChannelMapping | ( | int | *sourceChannelIndex*, |
|  |  | int | *destChannelIndex* ) |

Creates an output channel mapping.

When the [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.") method is called, the data returned in channel sourceChannelIndex by our input audio source will be copied to channel destChannelIndex of the final buffer.

Parameters
:   |  |  |
    | --- | --- |
    | sourceChannelIndex | the index of an output channel coming from our input audio source (i.e. the source specified when this object was created). |
    | destChannelIndex | the index of the output channel in the incoming audio data buffer during our [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.") callback |

## [◆](#aa47c6a04efb1376936572f7c0ebb59bc)getRemappedInputChannel()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| int juce::ChannelRemappingAudioSource::getRemappedInputChannel | ( | int | *inputChannelIndex* | ) | const |

Returns the channel from our input that will be sent to channel inputChannelIndex of our input audio source.

## [◆](#aa8e9889a93d7b7c7a45db2f6ffce3da2)getRemappedOutputChannel()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| int juce::ChannelRemappingAudioSource::getRemappedOutputChannel | ( | int | *outputChannelIndex* | ) | const |

Returns the output channel to which channel outputChannelIndex of our input audio source will be sent to.

## [◆](#ad65d96da48c7bc8a0fef37e565762558)createXml()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > juce::ChannelRemappingAudioSource::createXml | ( |  | ) | const |

Returns an XML object to encapsulate the state of the mappings.

See also
:   [restoreFromXml](#a8fdc9797d693432f9c0d378d76334a61 "Restores the mappings from an XML object created by createXML().")

## [◆](#a8fdc9797d693432f9c0d378d76334a61)restoreFromXml()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::ChannelRemappingAudioSource::restoreFromXml | ( | const [XmlElement](classjuce_1_1XmlElement.html) & |  | ) |  |

Restores the mappings from an XML object created by createXML().

See also
:   [createXml](#ad65d96da48c7bc8a0fef37e565762558 "Returns an XML object to encapsulate the state of the mappings.")

## [◆](#a38d33d10340f16ecfcaf879df90c46c4)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::ChannelRemappingAudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | overridevirtual |

Tells the source to prepare for playing.

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") has two states: prepared and unprepared.

The [prepareToPlay()](#a38d33d10340f16ecfcaf879df90c46c4 "Tells the source to prepare for playing.") method is guaranteed to be called at least once on an 'unprepared' source to put it into a 'prepared' state before any calls will be made to [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data."). This callback allows the source to initialise any resources it might need when playing.

Once playback has finished, the [releaseResources()](#aa336f50ec5b88c52733a7c0f8ce1cf62 "Allows the source to release anything it no longer needs after playback has stopped.") method is called to put the stream back into an 'unprepared' state.

Note that this method could be called more than once in succession without a matching call to [releaseResources()](#aa336f50ec5b88c52733a7c0f8ce1cf62 "Allows the source to release anything it no longer needs after playback has stopped."), so make sure your code is robust and can handle that kind of situation.

Parameters
:   |  |  |
    | --- | --- |
    | samplesPerBlockExpected | the number of samples that the source will be expected to supply each time its [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.") method is called. This number may vary slightly, because it will be dependent on audio hardware callbacks, and these aren't guaranteed to always use a constant block size, so the source should be able to cope with small variations. |
    | sampleRate | the sample rate that the output will be used at - this is needed by sources such as tone generators. |

See also
:   [releaseResources](#aa336f50ec5b88c52733a7c0f8ce1cf62 "Allows the source to release anything it no longer needs after playback has stopped."), [getNextAudioBlock](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e).

## [◆](#aa336f50ec5b88c52733a7c0f8ce1cf62)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::ChannelRemappingAudioSource::releaseResources | ( |  | ) |  | | overridevirtual |

Allows the source to release anything it no longer needs after playback has stopped.

This will be called when the source is no longer going to have its [getNextAudioBlock()](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.") method called, so it should release any spare memory, etc. that it might have allocated during the [prepareToPlay()](#a38d33d10340f16ecfcaf879df90c46c4 "Tells the source to prepare for playing.") call.

Note that there's no guarantee that [prepareToPlay()](#a38d33d10340f16ecfcaf879df90c46c4 "Tells the source to prepare for playing.") will actually have been called before [releaseResources()](#aa336f50ec5b88c52733a7c0f8ce1cf62 "Allows the source to release anything it no longer needs after playback has stopped."), and it may be called more than once in succession, so make sure your code is robust and doesn't make any assumptions about when it will be called.

See also
:   [prepareToPlay](#a38d33d10340f16ecfcaf879df90c46c4 "Tells the source to prepare for playing."), [getNextAudioBlock](#a2754178538f60806c48fcbb3ce070a75 "Called repeatedly to fetch subsequent blocks of audio data.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768).

## [◆](#a2754178538f60806c48fcbb3ce070a75)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ChannelRemappingAudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & | *bufferToFill* | ) |  | | overridevirtual |

Called repeatedly to fetch subsequent blocks of audio data.

After calling the [prepareToPlay()](#a38d33d10340f16ecfcaf879df90c46c4 "Tells the source to prepare for playing.") method, this callback will be made each time the audio playback hardware (or whatever other destination the audio data is going to) needs another block of data.

It will generally be called on a high-priority system thread, or possibly even an interrupt, so be careful not to do too much work here, as that will cause audio glitches!

See also
:   [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock()."), [prepareToPlay](#a38d33d10340f16ecfcaf879df90c46c4 "Tells the source to prepare for playing."), [releaseResources](#aa336f50ec5b88c52733a7c0f8ce1cf62 "Allows the source to release anything it no longer needs after playback has stopped.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d).

References [ChannelRemappingAudioSource()](#acc93c6c16562c9d845fd240fe0f28efc).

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