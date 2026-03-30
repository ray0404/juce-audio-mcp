- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [ResamplingAudioSource](classjuce_1_1ResamplingAudioSource.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1ResamplingAudioSource-members.html)

juce::ResamplingAudioSource Class Reference

## Detailed Description

A type of [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that takes an input source and changes its sample rate.

See also
:   [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio."), [LagrangeInterpolator](namespacejuce.html#a6693e6b8df635d6c6bd8d7bf3ccc72a3 "An interpolator for resampling a stream of floats using 4-point lagrange interpolation."), [CatmullRomInterpolator](namespacejuce.html#af50be3beb912ba5d4a4dc9b02a0845f0 "An interpolator for resampling a stream of floats using Catmull-Rom interpolation.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_ResamplingAudioSource.h](juce__ResamplingAudioSource_8h.html)

Inheritance diagram for juce::ResamplingAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [ResamplingAudioSource](#ad575fa288fcca2b6ffa37b0efa9ce26b) ([AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \*inputSource, bool deleteInputWhenDeleted, int numChannels=2) |
|  | Creates a [ResamplingAudioSource](classjuce_1_1ResamplingAudioSource.html "A type of AudioSource that takes an input source and changes its sample rate.") for a given input source. |
|  | [~ResamplingAudioSource](#abcc3b4e9d4a751c9b55427f310fc6fd7) () override |
|  | Destructor. |
| void | [setResamplingRatio](#ad4aad65176496280dc8b7404e92885c9) (double samplesInPerOutputSample) |
|  | Changes the resampling ratio. |
| double | [getResamplingRatio](#aa848829b71760bb2c65a493df00fe04b) () const noexcept |
|  | Returns the current resampling ratio. |
| void | [flushBuffers](#a8bffbbb660487361ed57ba322a3e736b) () |
|  | Clears any buffers and filters that the resampler is using. |
| void | [prepareToPlay](#a6586c31ddf4f6e53001599e561ca3b8b) (int samplesPerBlockExpected, double sampleRate) override |
|  | Tells the source to prepare for playing. |
| void | [releaseResources](#a298de4949df68699e1832953ae477190) () override |
|  | Allows the source to release anything it no longer needs after playback has stopped. |
| void | [getNextAudioBlock](#a6204573a30cef12f1ed96883ade0dc22) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &) override |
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

## [◆](#ad575fa288fcca2b6ffa37b0efa9ce26b)ResamplingAudioSource()

|  |  |  |  |
| --- | --- | --- | --- |
| juce::ResamplingAudioSource::ResamplingAudioSource | ( | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) \* | *inputSource*, |
|  |  | bool | *deleteInputWhenDeleted*, |
|  |  | int | *numChannels* = 2 ) |

Creates a [ResamplingAudioSource](classjuce_1_1ResamplingAudioSource.html "A type of AudioSource that takes an input source and changes its sample rate.") for a given input source.

Parameters
:   |  |  |
    | --- | --- |
    | inputSource | the input source to read from |
    | deleteInputWhenDeleted | if true, the input source will be deleted when this object is deleted |
    | numChannels | the number of channels to process |

References [juce::AudioSource::AudioSource()](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6).

## [◆](#abcc3b4e9d4a751c9b55427f310fc6fd7)~ResamplingAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::ResamplingAudioSource::~ResamplingAudioSource | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#ad4aad65176496280dc8b7404e92885c9)setResamplingRatio()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::ResamplingAudioSource::setResamplingRatio | ( | double | *samplesInPerOutputSample* | ) |  |

Changes the resampling ratio.

(This value can be changed at any time, even while the source is running).

Parameters
:   |  |  |
    | --- | --- |
    | samplesInPerOutputSample | if set to 1.0, the input is passed through; higher values will speed it up; lower values will slow it down. The ratio must be greater than 0 |

## [◆](#aa848829b71760bb2c65a493df00fe04b)getResamplingRatio()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::ResamplingAudioSource::getResamplingRatio | ( |  | ) | const | | inlinenoexcept |

Returns the current resampling ratio.

This is the value that was set by [setResamplingRatio()](#ad4aad65176496280dc8b7404e92885c9 "Changes the resampling ratio.").

## [◆](#a8bffbbb660487361ed57ba322a3e736b)flushBuffers()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::ResamplingAudioSource::flushBuffers | ( |  | ) |  |

Clears any buffers and filters that the resampler is using.

## [◆](#a6586c31ddf4f6e53001599e561ca3b8b)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::ResamplingAudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | overridevirtual |

Tells the source to prepare for playing.

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") has two states: prepared and unprepared.

The [prepareToPlay()](#a6586c31ddf4f6e53001599e561ca3b8b "Tells the source to prepare for playing.") method is guaranteed to be called at least once on an 'unprepared' source to put it into a 'prepared' state before any calls will be made to [getNextAudioBlock()](#a6204573a30cef12f1ed96883ade0dc22 "Called repeatedly to fetch subsequent blocks of audio data."). This callback allows the source to initialise any resources it might need when playing.

Once playback has finished, the [releaseResources()](#a298de4949df68699e1832953ae477190 "Allows the source to release anything it no longer needs after playback has stopped.") method is called to put the stream back into an 'unprepared' state.

Note that this method could be called more than once in succession without a matching call to [releaseResources()](#a298de4949df68699e1832953ae477190 "Allows the source to release anything it no longer needs after playback has stopped."), so make sure your code is robust and can handle that kind of situation.

Parameters
:   |  |  |
    | --- | --- |
    | samplesPerBlockExpected | the number of samples that the source will be expected to supply each time its [getNextAudioBlock()](#a6204573a30cef12f1ed96883ade0dc22 "Called repeatedly to fetch subsequent blocks of audio data.") method is called. This number may vary slightly, because it will be dependent on audio hardware callbacks, and these aren't guaranteed to always use a constant block size, so the source should be able to cope with small variations. |
    | sampleRate | the sample rate that the output will be used at - this is needed by sources such as tone generators. |

See also
:   [releaseResources](#a298de4949df68699e1832953ae477190 "Allows the source to release anything it no longer needs after playback has stopped."), [getNextAudioBlock](#a6204573a30cef12f1ed96883ade0dc22 "Called repeatedly to fetch subsequent blocks of audio data.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e).

## [◆](#a298de4949df68699e1832953ae477190)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::ResamplingAudioSource::releaseResources | ( |  | ) |  | | overridevirtual |

Allows the source to release anything it no longer needs after playback has stopped.

This will be called when the source is no longer going to have its [getNextAudioBlock()](#a6204573a30cef12f1ed96883ade0dc22 "Called repeatedly to fetch subsequent blocks of audio data.") method called, so it should release any spare memory, etc. that it might have allocated during the [prepareToPlay()](#a6586c31ddf4f6e53001599e561ca3b8b "Tells the source to prepare for playing.") call.

Note that there's no guarantee that [prepareToPlay()](#a6586c31ddf4f6e53001599e561ca3b8b "Tells the source to prepare for playing.") will actually have been called before [releaseResources()](#a298de4949df68699e1832953ae477190 "Allows the source to release anything it no longer needs after playback has stopped."), and it may be called more than once in succession, so make sure your code is robust and doesn't make any assumptions about when it will be called.

See also
:   [prepareToPlay](#a6586c31ddf4f6e53001599e561ca3b8b "Tells the source to prepare for playing."), [getNextAudioBlock](#a6204573a30cef12f1ed96883ade0dc22 "Called repeatedly to fetch subsequent blocks of audio data.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768).

## [◆](#a6204573a30cef12f1ed96883ade0dc22)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ResamplingAudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & | *bufferToFill* | ) |  | | overridevirtual |

Called repeatedly to fetch subsequent blocks of audio data.

After calling the [prepareToPlay()](#a6586c31ddf4f6e53001599e561ca3b8b "Tells the source to prepare for playing.") method, this callback will be made each time the audio playback hardware (or whatever other destination the audio data is going to) needs another block of data.

It will generally be called on a high-priority system thread, or possibly even an interrupt, so be careful not to do too much work here, as that will cause audio glitches!

See also
:   [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock()."), [prepareToPlay](#a6586c31ddf4f6e53001599e561ca3b8b "Tells the source to prepare for playing."), [releaseResources](#a298de4949df68699e1832953ae477190 "Allows the source to release anything it no longer needs after playback has stopped.")

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d).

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