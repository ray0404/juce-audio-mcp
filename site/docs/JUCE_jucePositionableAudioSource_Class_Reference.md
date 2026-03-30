- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html)

[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[List of all members](classjuce_1_1PositionableAudioSource-members.html)

juce::PositionableAudioSource Class Referenceabstract

## Detailed Description

A type of [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") which can be repositioned.

The basic [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") just streams continuously with no idea of a current time or length, so the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") is used for a finite stream that has a current read position.

See also
:   [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio."), [AudioTransportSource](classjuce_1_1AudioTransportSource.html "An AudioSource that takes a PositionableAudioSource and allows it to be played, stopped,...")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/sources/[juce\_PositionableAudioSource.h](juce__PositionableAudioSource_8h.html)

Inheritance diagram for juce::PositionableAudioSource:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [~PositionableAudioSource](#a57335aa9b241d923f87ad27eea7ac0ee) () override=default |
|  | Destructor. |
| virtual void | [setNextReadPosition](#a977a5aea85db94574b5f2562858ddcd7) ([int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) newPosition)=0 |
|  | Tells the stream to move to a new position. |
| virtual [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | [getNextReadPosition](#a2cec0d2b27406de6e1e171c92163f8e1) () const =0 |
|  | Returns the position from which the next block will be returned. |
| virtual [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | [getTotalLength](#a5565dadf1a33eda05c6e0a676b41f8f6) () const =0 |
|  | Returns the total length of the stream (in samples). |
| virtual bool | [isLooping](#a083b2d06f15212e66c68b37b43585a2a) () const =0 |
|  | Returns true if this source is actually playing in a loop. |
| virtual void | [setLooping](#a2d9c1cf8e3f2d6385d396eb9a5cdb743) (bool shouldLoop) |
|  | Tells the source whether you'd like it to play in a loop. |
| Public Member Functions inherited from [juce::AudioSource](classjuce_1_1AudioSource.html) | |
| virtual | [~AudioSource](classjuce_1_1AudioSource.html#a7b46d64fd02b8895937520d76faa0292) ()=default |
|  | Destructor. |
| virtual void | [prepareToPlay](classjuce_1_1AudioSource.html#a33632aded3deb6d35214cb86aed69d9e) (int samplesPerBlockExpected, double sampleRate)=0 |
|  | Tells the source to prepare for playing. |
| virtual void | [releaseResources](classjuce_1_1AudioSource.html#a19b1b0a38d6666b94d8e86156d064768) ()=0 |
|  | Allows the source to release anything it no longer needs after playback has stopped. |
| virtual void | [getNextAudioBlock](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d) (const [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) &bufferToFill)=0 |
|  | Called repeatedly to fetch subsequent blocks of audio data. |

|  |  |
| --- | --- |
| Protected Member Functions | |
|  | [PositionableAudioSource](#a1b79f74e8c093760b046aabe96fbf2a5) ()=default |
|  | Creates the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned."). |
| Protected Member Functions inherited from [juce::AudioSource](classjuce_1_1AudioSource.html) | |
|  | [AudioSource](classjuce_1_1AudioSource.html#a1fe269c67aa5d0dcf7cb23d485957df6) ()=default |
|  | Creates an [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio."). |

## Constructors and Destructors

## [◆](#a1b79f74e8c093760b046aabe96fbf2a5)PositionableAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::PositionableAudioSource::PositionableAudioSource | ( |  | ) |  | | protecteddefault |

Creates the [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.").

Referenced by [juce::BufferingAudioSource::BufferingAudioSource()](classjuce_1_1BufferingAudioSource.html#a748c56ffe0812a020876b8b7db0cbb96), [juce::AudioTransportSource::isLooping()](classjuce_1_1AudioTransportSource.html#aad4c344c658fc84917963033203053a6), and [juce::AudioTransportSource::setSource()](classjuce_1_1AudioTransportSource.html#aab7c5b8c21979b69f30dee5ec6eb2b18).

## [◆](#a57335aa9b241d923f87ad27eea7ac0ee)~PositionableAudioSource()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::PositionableAudioSource::~PositionableAudioSource | ( |  | ) |  | | overridedefault |

Destructor.

## Member Functions

## [◆](#a977a5aea85db94574b5f2562858ddcd7)setNextReadPosition()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::PositionableAudioSource::setNextReadPosition | ( | [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) | *newPosition* | ) |  | | pure virtual |

Tells the stream to move to a new position.

Calling this indicates that the next call to [AudioSource::getNextAudioBlock()](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.") should return samples from this position.

Note that this may be called on a different thread to [getNextAudioBlock()](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data."), so the subclass should make sure it's synchronised.

Implemented in [juce::AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html#acd31f1235c074d85c2aca3cd6daa3426), [juce::AudioTransportSource](classjuce_1_1AudioTransportSource.html#ad5c2f63bdcb1ab4c113338d65b93bbd0), [juce::BufferingAudioSource](classjuce_1_1BufferingAudioSource.html#a2a5b82249c15d449b625a6f7c39b2d55), and [juce::MemoryAudioSource](classjuce_1_1MemoryAudioSource.html#a4148a55f57ab5a095742b293f9159187).

## [◆](#a2cec0d2b27406de6e1e171c92163f8e1)getNextReadPosition()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) juce::PositionableAudioSource::getNextReadPosition | ( |  | ) | const | | pure virtual |

Returns the position from which the next block will be returned.

See also
:   [setNextReadPosition](#a977a5aea85db94574b5f2562858ddcd7 "Tells the stream to move to a new position.")

Implemented in [juce::AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html#a24fef87a173e35edae72d4241cc81031), [juce::AudioTransportSource](classjuce_1_1AudioTransportSource.html#a127479c748ef77d4a499b4f1ee7678be), [juce::BufferingAudioSource](classjuce_1_1BufferingAudioSource.html#aeaf93e4ec9f761a1b8b5aaeb6ffcbdf3), and [juce::MemoryAudioSource](classjuce_1_1MemoryAudioSource.html#a19533f105f7d3b030213a732a184ea6b).

## [◆](#a5565dadf1a33eda05c6e0a676b41f8f6)getTotalLength()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual [int64](namespacejuce.html#a6afa306885ea6220ef17d2a02cfa7f0a) juce::PositionableAudioSource::getTotalLength | ( |  | ) | const | | pure virtual |

Returns the total length of the stream (in samples).

Implemented in [juce::AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html#ae3cfa666df3392af641b4ff4d777a77b), [juce::AudioTransportSource](classjuce_1_1AudioTransportSource.html#a7c3ce635c69a8a40388590440184b112), [juce::BufferingAudioSource](classjuce_1_1BufferingAudioSource.html#a65f661362f37dca6873d77f031a17521), and [juce::MemoryAudioSource](classjuce_1_1MemoryAudioSource.html#a4310bb9fcdeb76ccef22b858ff91043b).

## [◆](#a083b2d06f15212e66c68b37b43585a2a)isLooping()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual bool juce::PositionableAudioSource::isLooping | ( |  | ) | const | | pure virtual |

Returns true if this source is actually playing in a loop.

Implemented in [juce::AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html#a6409ceea1636dc1c901039b1cb12a4de), [juce::AudioTransportSource](classjuce_1_1AudioTransportSource.html#aad4c344c658fc84917963033203053a6), [juce::BufferingAudioSource](classjuce_1_1BufferingAudioSource.html#a7eb7d477a81ddda912dfa1efc53fa553), and [juce::MemoryAudioSource](classjuce_1_1MemoryAudioSource.html#a111791152b61026b1b63a6b5e7c0fc31).

## [◆](#a2d9c1cf8e3f2d6385d396eb9a5cdb743)setLooping()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::PositionableAudioSource::setLooping | ( | bool | *shouldLoop* | ) |  | | virtual |

Tells the source whether you'd like it to play in a loop.

Reimplemented in [juce::AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html#ac1dd704b8a5b86ac7c7b43a00a2f34d1), and [juce::MemoryAudioSource](classjuce_1_1MemoryAudioSource.html#ad0996f43dbd3adae4fbcec8ae82c68c3).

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