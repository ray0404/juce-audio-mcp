- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AudioPlayHead](classjuce_1_1AudioPlayHead.html)

[Classes](#nested-classes) |
[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[List of all members](classjuce_1_1AudioPlayHead-members.html)

juce::AudioPlayHead Class Referenceabstract

## Detailed Description

A subclass of [AudioPlayHead](classjuce_1_1AudioPlayHead.html "A subclass of AudioPlayHead can supply information about the position and status of a moving play hea...") can supply information about the position and status of a moving play head during audio playback.

One of these can be supplied to an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins.") object so that it can find out about the position of the audio that it is rendering.

See also
:   [AudioProcessor::setPlayHead](classjuce_1_1AudioProcessor.html#ad9b029291afc0d95fdc086cf4134bfcf "Tells the processor to use this playhead object."), [AudioProcessor::getPlayHead](classjuce_1_1AudioProcessor.html#ade04ec505bbf0bbf980e6c6efad32286 "Returns the current AudioPlayHead object that should be used to find out the state and position of th...")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/audio\_play\_head/[juce\_AudioPlayHead.h](juce__AudioPlayHead_8h.html)

|  |  |
| --- | --- |
| Classes | |
| class | [FrameRate](classjuce_1_1AudioPlayHead_1_1FrameRate.html) |
|  | More descriptive frame rate type. [More...](classjuce_1_1AudioPlayHead_1_1FrameRate.html#details) |
| struct | [TimeSignature](structjuce_1_1AudioPlayHead_1_1TimeSignature.html) |
|  | Describes a musical time signature. [More...](structjuce_1_1AudioPlayHead_1_1TimeSignature.html#details) |
| struct | [LoopPoints](structjuce_1_1AudioPlayHead_1_1LoopPoints.html) |
|  | Holds the begin and end points of a looped region. [More...](structjuce_1_1AudioPlayHead_1_1LoopPoints.html#details) |
| struct | [CurrentPositionInfo](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html) |
|  | This type is deprecated; prefer [PositionInfo](classjuce_1_1AudioPlayHead_1_1PositionInfo.html "Describes the time at the start of the current audio callback.") instead. [More...](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#details) |
| class | [PositionInfo](classjuce_1_1AudioPlayHead_1_1PositionInfo.html) |
|  | Describes the time at the start of the current audio callback. [More...](classjuce_1_1AudioPlayHead_1_1PositionInfo.html#details) |

|  |  |
| --- | --- |
| Public Types | |
| enum | [FrameRateType](#a504188341046155d2a43cd6f53806e1b) {     [fps23976](#a504188341046155d2a43cd6f53806e1ba631ff0bdc9186df5aaa421eb09b5474c) = 0 , [fps24](#a504188341046155d2a43cd6f53806e1ba40cffd9d669e26ef0d5c9cd669e772e9) = 1 , [fps25](#a504188341046155d2a43cd6f53806e1bac5f6907a1bb84db2425e5457bd272f4b) = 2 , [fps2997](#a504188341046155d2a43cd6f53806e1ba7f19b161b8412d81cee7b547ea52181e) = 3 ,     [fps30](#a504188341046155d2a43cd6f53806e1bad98effe976262c7e30e22dcf52a789f6) = 4 , [fps2997drop](#a504188341046155d2a43cd6f53806e1bad2ff09a2a100060a3af839b5c6816c11) = 5 , [fps30drop](#a504188341046155d2a43cd6f53806e1bacb70bb7c764cda37fe634ba4b2ae2be0) = 6 , [fps60](#a504188341046155d2a43cd6f53806e1baf1875a0abcc18427e321f682a27ee13b) = 7 ,     [fps60drop](#a504188341046155d2a43cd6f53806e1ba5e774cbe4490ccef4c0c9127b34b12b4) = 8 , [fpsUnknown](#a504188341046155d2a43cd6f53806e1ba9f8e1d4c15566ebd8406051194f12f51) = 99   } |
|  | Frame rate types. [More...](#a504188341046155d2a43cd6f53806e1b) |

|  |  |
| --- | --- |
| Public Member Functions | |
| virtual | [~AudioPlayHead](#acb05f429a7ab201bbf8233ca176d9082) ()=default |
| bool | [getCurrentPosition](#ac84305ac5e0cc9cb80762298843fa0a7) ([CurrentPositionInfo](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html) &result) |
|  | Deprecated, use [getPosition()](#a2835803c27bb11210b07209f5eca873a "Fetches details about the transport's position at the start of the current processing block.") instead. |
| virtual [Optional](classjuce_1_1Optional.html)< [PositionInfo](classjuce_1_1AudioPlayHead_1_1PositionInfo.html) > | [getPosition](#a2835803c27bb11210b07209f5eca873a) () const =0 |
|  | Fetches details about the transport's position at the start of the current processing block. |
| virtual bool | [canControlTransport](#a29fa1945bf49374ea06bdd571c59c8c4) () |
|  | Returns true if this object can control the transport. |
| virtual void | [transportPlay](#a8c987311a6d6f8f8115ea3e095609164) (bool shouldStartPlaying) |
|  | Starts or stops the audio. |
| virtual void | [transportRecord](#ab69d646fae85d35b26a05a26d4cd12b1) (bool shouldStartRecording) |
|  | Starts or stops recording the audio. |
| virtual void | [transportRewind](#add34dd486320eeb3b84378f76d73944c) () |
|  | Rewinds the audio. |

|  |  |
| --- | --- |
| Protected Member Functions | |
|  | [AudioPlayHead](#a9ab109d35055ef6c45f684802e11565c) ()=default |

## Member Enums

## [◆](#a504188341046155d2a43cd6f53806e1b)FrameRateType

|  |
| --- |
| enum [juce::AudioPlayHead::FrameRateType](#a504188341046155d2a43cd6f53806e1b) |

Frame rate types.

| Enumerator | |
| --- | --- |
| fps23976 |  |
| fps24 |  |
| fps25 |  |
| fps2997 |  |
| fps30 |  |
| fps2997drop |  |
| fps30drop |  |
| fps60 |  |
| fps60drop |  |
| fpsUnknown |  |

## Constructors and Destructors

## [◆](#a9ab109d35055ef6c45f684802e11565c)AudioPlayHead()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::AudioPlayHead::AudioPlayHead | ( |  | ) |  | | protecteddefault |

## [◆](#acb05f429a7ab201bbf8233ca176d9082)~AudioPlayHead()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual juce::AudioPlayHead::~AudioPlayHead | ( |  | ) |  | | virtualdefault |

## Member Functions

## [◆](#ac84305ac5e0cc9cb80762298843fa0a7)getCurrentPosition()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::AudioPlayHead::getCurrentPosition | ( | [CurrentPositionInfo](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html) & | *result* | ) |  | | inline |

Deprecated, use [getPosition()](#a2835803c27bb11210b07209f5eca873a "Fetches details about the transport's position at the start of the current processing block.") instead.

Fills-in the given structure with details about the transport's position at the start of the current processing block. If this method returns false then the current play head position is not available and the given structure will be undefined.

You can ONLY call this from your processBlock() method! Calling it at other times will produce undefined behaviour, as the host may not have any context in which a time would make sense, and some hosts will almost certainly have multithreading issues if it's not called on the audio thread.

References [juce::AudioPlayHead::CurrentPositionInfo::bpm](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a928dfbf707b4a94f34dfd818ef379636), [juce::AudioPlayHead::CurrentPositionInfo::editOriginTime](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#ab948d43ab730915bf0c185eaa60eabe6), [juce::AudioPlayHead::CurrentPositionInfo::frameRate](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a8dbabafc2ce87aca398763489f2f6612), [getPosition()](#a2835803c27bb11210b07209f5eca873a), [juce::AudioPlayHead::CurrentPositionInfo::isLooping](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a98c11a68e79549ae8c281812cdee2515), [juce::AudioPlayHead::CurrentPositionInfo::isPlaying](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a75eee50183b880ecb7beb1798a15aa34), [juce::AudioPlayHead::CurrentPositionInfo::isRecording](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#ad7e6357482c8ed16c3969c9b84ba0c8d), [juce::AudioPlayHead::CurrentPositionInfo::ppqLoopEnd](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a3640f4196da80b27ceded79e769c4158), [juce::AudioPlayHead::CurrentPositionInfo::ppqLoopStart](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a73509c0ea24105b1cf731b01e9073117), [juce::AudioPlayHead::CurrentPositionInfo::ppqPosition](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a7609b365482d66fdbb373d340e0e4f60), [juce::AudioPlayHead::CurrentPositionInfo::ppqPositionOfLastBarStart](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a06e573d54da93b649f2f49c54f6c6b0d), [juce::AudioPlayHead::CurrentPositionInfo::resetToDefault()](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a390adaa30aeb66a7f04edac789c3917d), [juce::AudioPlayHead::CurrentPositionInfo::timeInSamples](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#aabdd1261bcdfe7b9a1e83125bd9e3f16), [juce::AudioPlayHead::CurrentPositionInfo::timeInSeconds](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#ac8ca9de3389ca0342248345aa2c18b83), [juce::AudioPlayHead::CurrentPositionInfo::timeSigDenominator](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a047e11e976df93387fa36972bbe24e82), and [juce::AudioPlayHead::CurrentPositionInfo::timeSigNumerator](structjuce_1_1AudioPlayHead_1_1CurrentPositionInfo.html#a5e7b1aa40a7825fdb0139eab8fb1a15f).

## [◆](#a2835803c27bb11210b07209f5eca873a)getPosition()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual [Optional](classjuce_1_1Optional.html)< [PositionInfo](classjuce_1_1AudioPlayHead_1_1PositionInfo.html) > juce::AudioPlayHead::getPosition | ( |  | ) | const | | pure virtual |

Fetches details about the transport's position at the start of the current processing block.

If this method returns nullopt then the current play head position is not available.

A non-null return value just indicates that the host was able to provide some\* relevant timing information. Individual [PositionInfo](classjuce_1_1AudioPlayHead_1_1PositionInfo.html "Describes the time at the start of the current audio callback.") getters may still return nullopt.

You can ONLY call this from your processBlock() method! Calling it at other times will produce undefined behaviour, as the host may not have any context in which a time would make sense, and some hosts will almost certainly have multithreading issues if it's not called on the audio thread.

Referenced by [getCurrentPosition()](#ac84305ac5e0cc9cb80762298843fa0a7).

## [◆](#a29fa1945bf49374ea06bdd571c59c8c4)canControlTransport()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual bool juce::AudioPlayHead::canControlTransport | ( |  | ) |  | | virtual |

Returns true if this object can control the transport.

## [◆](#a8c987311a6d6f8f8115ea3e095609164)transportPlay()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::AudioPlayHead::transportPlay | ( | bool | *shouldStartPlaying* | ) |  | | virtual |

Starts or stops the audio.

## [◆](#ab69d646fae85d35b26a05a26d4cd12b1)transportRecord()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::AudioPlayHead::transportRecord | ( | bool | *shouldStartRecording* | ) |  | | virtual |

Starts or stops recording the audio.

## [◆](#add34dd486320eeb3b84378f76d73944c)transportRewind()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual void juce::AudioPlayHead::transportRewind | ( |  | ) |  | | virtual |

Rewinds the audio.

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