- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [BufferingAudioSource](classjuce_1_1BufferingAudioSource.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1BufferingAudioSource-members.html)

juce::BufferingAudioSource Class Reference

## Detailed Description

An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") which takes another source as input, and buffers it using a thread.

Create this as a wrapper around another thread, and it will read-ahead with a background thread to smooth out playback. You can either create one of these directly, or use it indirectly using an [AudioTransportSource](classjuce_1_1AudioTransportSource.html "An AudioSource that takes a PositionableAudioSource and allows it to be played, stopped,...").

See also
:   [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned."), [AudioTransportSource](classjuce_1_1AudioTransportSource.html "An AudioSource that takes a PositionableAudioSource and allows it to be played, stopped,...")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_BufferingAudioSource.h](juce__BufferingAudioSource_8h.html)

Inheritance diagram for juce::BufferingAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [BufferingAudioSource](#a748c56ffe0812a020876b8b7db0cbb96) ([PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a1b79f74e8c093760b046aabe96fbf2a5) \*source, [TimeSliceThread](classjuce_1_1TimeSliceClient.html#ae2223f00bdb9eb1f9893305bac3bb600) &backgroundThread, bool deleteSourceWhenDeleted, int numberOfSamplesToBuffer, int numberOfChannels=2, bool prefillBufferOnPrepareToPlay=true) |
|  | Creates a [BufferingAudioSource](classjuce_1_1BufferingAudioSource.html "An AudioSource which takes another source as input, and buffers it using a thread."). |
|  | [~BufferingAudioSource](#a66a3911b128284527d3b3f3829961874) () override |
|  | Destructor. |
| void | [prepareToPlay](#af233e5c28e871e87e6ed9fae6e57b991) (int samplesPerBlockExpected, double sampleRate) override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [releaseResources](#ae6b6084c0fe7ac9dfffe599ae7ceab2e) () override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [getNextAudioBlock](#a135a967ceede57c3eb7c01e8e4e7d7be) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &) override |
|  | Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method. |
| void | [setNextReadPosition](#a2a5b82249c15d449b625a6f7c39b2d55) ([int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) newPosition) override |
|  | Implements the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | [getNextReadPosition](#aeaf93e4ec9f761a1b8b5aaeb6ffcbdf3) () const override |
|  | Implements the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | [getTotalLength](#a65f661362f37dca6873d77f031a17521) () const override |
|  | Implements the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| bool | [isLooping](#a7eb7d477a81ddda912dfa1efc53fa553) () const override |
|  | Implements the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method. |
| bool | [waitForNextAudioBlockReady](#a79fa8f05c6dbe972dcdca400571fdd2f) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &info, [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) timeout) |
|  | A useful function to block until the next the buffer info can be filled. |
| Public Member Functions inherited from [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html) | |
|  | [~PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a57335aa9b241d923f87ad27eea7ac0ee) () override=default |
|  | Destructor. |
| virtual void | [setLooping](classjuce_1_1PositionableAudioSource.html#a2d9c1cf8e3f2d6385d396eb9a5cdb743) (bool shouldLoop) |
|  | Tells the source whether you'd like it to play in a loop. |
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

## [◆](#a748c56ffe0812a020876b8b7db0cbb96)BufferingAudioSource()

|  |  |  |  |
| --- | --- | --- | --- |
| juce::BufferingAudioSource::BufferingAudioSource | ( | [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a1b79f74e8c093760b046aabe96fbf2a5) \* | *source*, |
|  |  | [TimeSliceThread](classjuce_1_1TimeSliceClient.html#ae2223f00bdb9eb1f9893305bac3bb600) & | *backgroundThread*, |
|  |  | bool | *deleteSourceWhenDeleted*, |
|  |  | int | *numberOfSamplesToBuffer*, |
|  |  | int | *numberOfChannels* = 2, |
|  |  | bool | *prefillBufferOnPrepareToPlay* = true ) |

Creates a [BufferingAudioSource](classjuce_1_1BufferingAudioSource.html "An AudioSource which takes another source as input, and buffers it using a thread.").

Parameters
:   |  |  |
    | --- | --- |
    | source | the input source to read from |
    | backgroundThread | a background thread that will be used for the background read-ahead. This object must not be deleted until after any BufferingAudioSources that are using it have been deleted! |
    | deleteSourceWhenDeleted | if true, then the input source object will be deleted when this object is deleted |
    | numberOfSamplesToBuffer | the size of buffer to use for reading ahead |
    | numberOfChannels | the number of channels that will be played |
    | prefillBufferOnPrepareToPlay | if true, then calling prepareToPlay on this object will block until the buffer has been filled |

References [juce::PositionableAudioSource::PositionableAudioSource()](classjuce_1_1PositionableAudioSource.html#a1b79f74e8c093760b046aabe96fbf2a5), and [juce::TimeSliceClient::TimeSliceThread](classjuce_1_1TimeSliceClient.html#ae2223f00bdb9eb1f9893305bac3bb600).

## [◆](#a66a3911b128284527d3b3f3829961874)~BufferingAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::BufferingAudioSource::~BufferingAudioSource | ( |  | ) |  | | override |

Destructor.

The input source may be deleted depending on whether the deleteSourceWhenDeleted flag was set in the constructor.

## Member Functions

## [◆](#af233e5c28e871e87e6ed9fae6e57b991)prepareToPlay()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::BufferingAudioSource::prepareToPlay | ( | int | *samplesPerBlockExpected*, | |  |  | double | *sampleRate* ) | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e).

## [◆](#ae6b6084c0fe7ac9dfffe599ae7ceab2e)releaseResources()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::BufferingAudioSource::releaseResources | ( |  | ) |  | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768).

## [◆](#a135a967ceede57c3eb7c01e8e4e7d7be)getNextAudioBlock()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::BufferingAudioSource::getNextAudioBlock | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & |  | ) |  | | overridevirtual |

Implementation of the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") method.

Implements [juce::AudioSource](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d).

## [◆](#a2a5b82249c15d449b625a6f7c39b2d55)setNextReadPosition()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::BufferingAudioSource::setNextReadPosition | ( | [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | *newPosition* | ) |  | | overridevirtual |

Implements the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Implements [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a977a5aea85db94574b5f2562858ddcd7).

## [◆](#aeaf93e4ec9f761a1b8b5aaeb6ffcbdf3)getNextReadPosition()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) juce::BufferingAudioSource::getNextReadPosition | ( |  | ) | const | | overridevirtual |

Implements the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Implements [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a2cec0d2b27406de6e1e171c92163f8e1).

## [◆](#a65f661362f37dca6873d77f031a17521)getTotalLength()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) juce::BufferingAudioSource::getTotalLength | ( |  | ) | const | | inlineoverridevirtual |

Implements the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Implements [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a5565dadf1a33eda05c6e0a676b41f8f6).

## [◆](#a7eb7d477a81ddda912dfa1efc53fa553)isLooping()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::BufferingAudioSource::isLooping | ( |  | ) | const | | inlineoverridevirtual |

Implements the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") method.

Implements [juce::PositionableAudioSource](classjuce_1_1PositionableAudioSource.html#a083b2d06f15212e66c68b37b43585a2a).

## [◆](#a79fa8f05c6dbe972dcdca400571fdd2f)waitForNextAudioBlockReady()

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::BufferingAudioSource::waitForNextAudioBlockReady | ( | const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) & | *info*, |
|  |  | [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) | *timeout* ) |

A useful function to block until the next the buffer info can be filled.

This is useful for offline rendering.

References [juce::TimeSliceClient::TimeSliceThread](classjuce_1_1TimeSliceClient.html#ae2223f00bdb9eb1f9893305bac3bb600).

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