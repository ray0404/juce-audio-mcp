- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [ReverbAudioSource](classjuce_1_1ReverbAudioSource.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1ReverbAudioSource-members.html)

juce::ReverbAudioSource Class Reference

## Detailed Description

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that uses the [Reverb](classjuce_1_1Reverb.html "Performs a simple reverb effect on a stream of audio data.") class to apply a reverb to another [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.").

See also
:   [Reverb](classjuce_1_1Reverb.html "Performs a simple reverb effect on a stream of audio data.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_ReverbAudioSource.h](juce__ReverbAudioSource_8h.html)

Inheritance diagram for juce::ReverbAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [ReverbAudioSource](#a42ddf32a2da01ef6849d9113b9f15dae) ([AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \*inputSource, bool deleteInputWhenDeleted) |
|  | Creates a [ReverbAudioSource](classjuce_1_1ReverbAudioSource.html "An AudioSource that uses the Reverb class to apply a reverb to another AudioSource.") to process a given input source. |
|  | [~ReverbAudioSource](#a8f74e4edad81641f1970e50b9cf99b80) () override |
|  | Destructor. |
| const [Reverb::Parameters](structjuce_1_1Reverb_1_1Parameters.html) & | [getParameters](#a00551ae32fa59a3d89b33ed3dcb42501) () const noexcept |
|  | Returns the parameters from the reverb. |
| void | [setParameters](#a6130e811aba59c5e56fcda4b3c98dcec) (const [Reverb::Parameters](structjuce_1_1Reverb_1_1Parameters.html) &newParams) |
|  | Changes the reverb's parameters. |
| void | [setBypassed](#ad7407d5c917ba73fdb44ec6767448141) (bool [isBypassed](#a23379c9a0e2f32f8ccbd576344f6268e)) noexcept |
| bool | [isBypassed](#a23379c9a0e2f32f8ccbd576344f6268e) () const noexcept |
| void | [prepareToPlay](#a794dc93d8064b56d37d07d05756229fa) (int samplesPerBlockExpected, double sampleRate) override |
|  | Tells the source to prepare for playing. |
| void | [releaseResources](#ae48d1e03fbd36136791a0f9af7edc9f2) () override |
|  | Allows the source to release anything it no longer needs after playback has stopped. |
| void | [getNextAudioBlock](#ae6d003ecaef4ff4a57310c8570a50be4) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &) override |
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

## [◆](#a42ddf32a2da01ef6849d9113b9f15dae)ReverbAudioSource()

|  |  |  |  |
| --- | --- | --- | --- |
| juce::ReverbAudioSource::ReverbAudioSource | ( | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \* | *inputSource*, |
|  |  | bool | *deleteInputWhenDeleted* ) |

Creates a [ReverbAudioSource](classjuce_1_1ReverbAudioSource.html "An AudioSource that uses the Reverb class to apply a reverb to another AudioSource.") to process a given input source.

Parameters
:   |  |  |
    | --- | --- |
    | inputSource | the input source to read from - this must not be null |
    | deleteInputWhenDeleted | if true, the input source will be deleted when this object is deleted |

References [juce::AudioSource::AudioSource()](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6).

Referenced by [getNextAudioBlock()](#ae6d003ecaef4ff4a57310c8570a50be4).

## [◆](#a8f74e4edad81641f1970e50b9cf99b80)~ReverbAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::ReverbAudioSource::~ReverbAudioSource | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#a00551ae32fa59a3d89b33ed3dcb42501)getParameters()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | const [Reverb::Parameters](structjuce_1_1Reverb_1_1Parameters.html) & juce::ReverbAudioSource::getParameters | ( |  | ) | const | | inlinenoexcept |

Returns the parameters from the reverb.

## [◆](#a6130e811aba59c5e56fcda4b3c98dcec)setParameters()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::ReverbAudioSource::setParameters | ( | const [Reverb::Parameters](structjuce_1_1Reverb_1_1Parameters.html) & | *newParams* | ) |  |

Changes the reverb's parameters.

## [◆](#ad7407d5c917ba73fdb44ec6767448141)setBypassed()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ReverbAudioSource::setBypassed | ( | bool | *isBypassed* | ) |  | | noexcept |

References [isBypassed()](#a23379c9a0e2f32f8ccbd576344f6268e).

## [◆](#a23379c9a0e2f32f8ccbd576344f6268e)isBypassed()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::ReverbAudioSource::isBypassed | ( |  | ) | const | | inlinenoexcept |

Referenced by [setBypassed()](#ad7407d5c917ba73fdb44ec6767448141).

## [◆](#a794dc93d8064b56d37d07d05756229fa)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::ReverbAudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | overridevirtual |

Tells the source to prepare for playing.

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") has two states: prepared and unprepared.

The [prepareToPlay()](#a794dc93d8064b56d37d07d05756229fa "Tells the source to prepare for playing.") method is guaranteed to be called at least once on an 'unprepared' source to put it into a 'prepared' state before any calls will be made to [getNextAudioBlock()](#ae6d003ecaef4ff4a57310c8570a50be4 "Called repeatedly to fetch subsequent blocks of audio data."). This callback allows the source to initialise any resources it might need when playing.

Once playback has finished, the [releaseResources()](#ae48d1e03fbd36136791a0f9af7edc9f2 "Allows the source to release anything it no longer needs after playback has stopped.") method is called to put the stream back into an 'unprepared' state.

Note that this method could be called more than once in succession without a matching call to [releaseResources()](#ae48d1e03fbd36136791a0f9af7edc9f2 "Allows the source to release anything it no longer needs after playback has stopped."), so make sure your code is robust and can handle that kind of situation.

Parameters
:   |  |  |
    | --- | --- |
    | samplesPerBlockExpected | the number of samples that the source will be expected to supply each time its [getNextAudioBlock()](#ae6d003ecaef4ff4a57310c8570a50be4 "Called repeatedly to fetch subsequent blocks of audio data.") method is called. This number may vary slightly, because it will be dependent on audio hardware callbacks, and these aren't guaranteed to always use a constant block size, so the source should be able to cope with small variations. |
    | sampleRate | the sample rate that the output will be used at - this is needed by sources such as tone generators. |

See also
:   [releaseResources](#ae48d1e03fbd36136791a0f9af7edc9f2 "Allows the source to release anything it no longer needs after playback has stopped."), [getNextAudioBlock](#ae6d003ecaef4ff4a57310c8570a50be4 "Called repeatedly to fetch subsequent blocks of audio data.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e).

## [◆](#ae48d1e03fbd36136791a0f9af7edc9f2)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::ReverbAudioSource::releaseResources | ( |  | ) |  | | overridevirtual |

Allows the source to release anything it no longer needs after playback has stopped.

This will be called when the source is no longer going to have its [getNextAudioBlock()](#ae6d003ecaef4ff4a57310c8570a50be4 "Called repeatedly to fetch subsequent blocks of audio data.") method called, so it should release any spare memory, etc. that it might have allocated during the [prepareToPlay()](#a794dc93d8064b56d37d07d05756229fa "Tells the source to prepare for playing.") call.

Note that there's no guarantee that [prepareToPlay()](#a794dc93d8064b56d37d07d05756229fa "Tells the source to prepare for playing.") will actually have been called before [releaseResources()](#ae48d1e03fbd36136791a0f9af7edc9f2 "Allows the source to release anything it no longer needs after playback has stopped."), and it may be called more than once in succession, so make sure your code is robust and doesn't make any assumptions about when it will be called.

See also
:   [prepareToPlay](#a794dc93d8064b56d37d07d05756229fa "Tells the source to prepare for playing."), [getNextAudioBlock](#ae6d003ecaef4ff4a57310c8570a50be4 "Called repeatedly to fetch subsequent blocks of audio data.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768).

## [◆](#ae6d003ecaef4ff4a57310c8570a50be4)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ReverbAudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & | *bufferToFill* | ) |  | | overridevirtual |

Called repeatedly to fetch subsequent blocks of audio data.

After calling the [prepareToPlay()](#a794dc93d8064b56d37d07d05756229fa "Tells the source to prepare for playing.") method, this callback will be made each time the audio playback hardware (or whatever other destination the audio data is going to) needs another block of data.

It will generally be called on a high-priority system thread, or possibly even an interrupt, so be careful not to do too much work here, as that will cause audio glitches!

See also
:   [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock()."), [prepareToPlay](#a794dc93d8064b56d37d07d05756229fa "Tells the source to prepare for playing."), [releaseResources](#ae48d1e03fbd36136791a0f9af7edc9f2 "Allows the source to release anything it no longer needs after playback has stopped.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d).

References [ReverbAudioSource()](#a42ddf32a2da01ef6849d9113b9f15dae).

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