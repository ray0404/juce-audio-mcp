- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [IIRFilterAudioSource](classjuce_1_1IIRFilterAudioSource.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1IIRFilterAudioSource-members.html)

juce::IIRFilterAudioSource Class Reference

## Detailed Description

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that performs an IIR filter on another source.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_IIRFilterAudioSource.h](juce__IIRFilterAudioSource_8h.html)

Inheritance diagram for juce::IIRFilterAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [IIRFilterAudioSource](#a667825fac68350cc18e18a357e50e74c) ([AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \*inputSource, bool deleteInputWhenDeleted) |
|  | Creates a [IIRFilterAudioSource](classjuce_1_1IIRFilterAudioSource.html "An AudioSource that performs an IIR filter on another source.") for a given input source. |
|  | [~IIRFilterAudioSource](#ab2584263c4c80e459e6873db6e236a01) () override |
|  | Destructor. |
| void | [setCoefficients](#a5d221796f090c013c5a8daf3362cdfcd) (const [IIRCoefficients](classjuce_1_1IIRCoefficients.html) &newCoefficients) |
|  | Changes the filter to use the same parameters as the one being passed in. |
| void | [makeInactive](#a31518c98f035e4b5ee67b2675b0e0160) () |
|  | Calls [IIRFilter::makeInactive()](classjuce_1_1IIRFilterBase.html#a0f025a4e5adb864f8aae5251b2c807d8) on all the filters being used internally. |
| void | [prepareToPlay](#a3c2e2450e62d763017b01e73074a1c09) (int samplesPerBlockExpected, double sampleRate) override |
|  | Tells the source to prepare for playing. |
| void | [releaseResources](#a6e070bb9f28749a4afb64313031478d1) () override |
|  | Allows the source to release anything it no longer needs after playback has stopped. |
| void | [getNextAudioBlock](#ac6ef798affb9aa27fe10db8a19d3e096) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &) override |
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

## [◆](#a667825fac68350cc18e18a357e50e74c)IIRFilterAudioSource()

|  |  |  |  |
| --- | --- | --- | --- |
| juce::IIRFilterAudioSource::IIRFilterAudioSource | ( | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \* | *inputSource*, |
|  |  | bool | *deleteInputWhenDeleted* ) |

Creates a [IIRFilterAudioSource](classjuce_1_1IIRFilterAudioSource.html "An AudioSource that performs an IIR filter on another source.") for a given input source.

Parameters
:   |  |  |
    | --- | --- |
    | inputSource | the input source to read from - this must not be null |
    | deleteInputWhenDeleted | if true, the input source will be deleted when this object is deleted |

References [juce::AudioSource::AudioSource()](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6).

Referenced by [getNextAudioBlock()](#ac6ef798affb9aa27fe10db8a19d3e096).

## [◆](#ab2584263c4c80e459e6873db6e236a01)~IIRFilterAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::IIRFilterAudioSource::~IIRFilterAudioSource | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#a5d221796f090c013c5a8daf3362cdfcd)setCoefficients()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::IIRFilterAudioSource::setCoefficients | ( | const [IIRCoefficients](classjuce_1_1IIRCoefficients.html) & | *newCoefficients* | ) |  |

Changes the filter to use the same parameters as the one being passed in.

## [◆](#a31518c98f035e4b5ee67b2675b0e0160)makeInactive()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::IIRFilterAudioSource::makeInactive | ( |  | ) |  |

Calls [IIRFilter::makeInactive()](classjuce_1_1IIRFilterBase.html#a0f025a4e5adb864f8aae5251b2c807d8) on all the filters being used internally.

## [◆](#a3c2e2450e62d763017b01e73074a1c09)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::IIRFilterAudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | overridevirtual |

Tells the source to prepare for playing.

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") has two states: prepared and unprepared.

The [prepareToPlay()](#a3c2e2450e62d763017b01e73074a1c09 "Tells the source to prepare for playing.") method is guaranteed to be called at least once on an 'unprepared' source to put it into a 'prepared' state before any calls will be made to [getNextAudioBlock()](#ac6ef798affb9aa27fe10db8a19d3e096 "Called repeatedly to fetch subsequent blocks of audio data."). This callback allows the source to initialise any resources it might need when playing.

Once playback has finished, the [releaseResources()](#a6e070bb9f28749a4afb64313031478d1 "Allows the source to release anything it no longer needs after playback has stopped.") method is called to put the stream back into an 'unprepared' state.

Note that this method could be called more than once in succession without a matching call to [releaseResources()](#a6e070bb9f28749a4afb64313031478d1 "Allows the source to release anything it no longer needs after playback has stopped."), so make sure your code is robust and can handle that kind of situation.

Parameters
:   |  |  |
    | --- | --- |
    | samplesPerBlockExpected | the number of samples that the source will be expected to supply each time its [getNextAudioBlock()](#ac6ef798affb9aa27fe10db8a19d3e096 "Called repeatedly to fetch subsequent blocks of audio data.") method is called. This number may vary slightly, because it will be dependent on audio hardware callbacks, and these aren't guaranteed to always use a constant block size, so the source should be able to cope with small variations. |
    | sampleRate | the sample rate that the output will be used at - this is needed by sources such as tone generators. |

See also
:   [releaseResources](#a6e070bb9f28749a4afb64313031478d1 "Allows the source to release anything it no longer needs after playback has stopped."), [getNextAudioBlock](#ac6ef798affb9aa27fe10db8a19d3e096 "Called repeatedly to fetch subsequent blocks of audio data.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e).

## [◆](#a6e070bb9f28749a4afb64313031478d1)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::IIRFilterAudioSource::releaseResources | ( |  | ) |  | | overridevirtual |

Allows the source to release anything it no longer needs after playback has stopped.

This will be called when the source is no longer going to have its [getNextAudioBlock()](#ac6ef798affb9aa27fe10db8a19d3e096 "Called repeatedly to fetch subsequent blocks of audio data.") method called, so it should release any spare memory, etc. that it might have allocated during the [prepareToPlay()](#a3c2e2450e62d763017b01e73074a1c09 "Tells the source to prepare for playing.") call.

Note that there's no guarantee that [prepareToPlay()](#a3c2e2450e62d763017b01e73074a1c09 "Tells the source to prepare for playing.") will actually have been called before [releaseResources()](#a6e070bb9f28749a4afb64313031478d1 "Allows the source to release anything it no longer needs after playback has stopped."), and it may be called more than once in succession, so make sure your code is robust and doesn't make any assumptions about when it will be called.

See also
:   [prepareToPlay](#a3c2e2450e62d763017b01e73074a1c09 "Tells the source to prepare for playing."), [getNextAudioBlock](#ac6ef798affb9aa27fe10db8a19d3e096 "Called repeatedly to fetch subsequent blocks of audio data.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768).

## [◆](#ac6ef798affb9aa27fe10db8a19d3e096)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::IIRFilterAudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & | *bufferToFill* | ) |  | | overridevirtual |

Called repeatedly to fetch subsequent blocks of audio data.

After calling the [prepareToPlay()](#a3c2e2450e62d763017b01e73074a1c09 "Tells the source to prepare for playing.") method, this callback will be made each time the audio playback hardware (or whatever other destination the audio data is going to) needs another block of data.

It will generally be called on a high-priority system thread, or possibly even an interrupt, so be careful not to do too much work here, as that will cause audio glitches!

See also
:   [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock()."), [prepareToPlay](#a3c2e2450e62d763017b01e73074a1c09 "Tells the source to prepare for playing."), [releaseResources](#a6e070bb9f28749a4afb64313031478d1 "Allows the source to release anything it no longer needs after playback has stopped.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d).

References [IIRFilterAudioSource()](#a667825fac68350cc18e18a357e50e74c).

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