- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html)

[Public Member Functions](#pub-methods) |
[Public Attributes](#pub-attribs) |
[List of all members](structjuce_1_1AudioSourceChannelInfo-members.html)

juce::AudioSourceChannelInfo Struct Reference

## Detailed Description

Used by [AudioSource::getNextAudioBlock()](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.").

---

The documentation for this struct was generated from the following file:

- juce\_audio\_basics/sources/[juce\_AudioSource.h](juce__AudioSource_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [AudioSourceChannelInfo](#ab684ece952c9d6700acd00a991912cfb) ()=default |
|  | Creates an uninitialised [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock()."). |
|  | [AudioSourceChannelInfo](#a016f5cb9924cd5224584c2ebcdb78ef4) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > \*bufferToUse, int startSampleOffset, int numSamplesToUse) noexcept |
|  | Creates an [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock()."). |
|  | [AudioSourceChannelInfo](#a9fa91536ebf13996f69c15c67f2aa65f) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > &bufferToUse) noexcept |
|  | Creates an [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock().") that uses the whole of a buffer. |
| void | [clearActiveBufferRegion](#a7cf516936c955df6539adcb139e66635) () const |
|  | Convenient method to clear the buffer if the source is not producing any data. |

|  |  |
| --- | --- |
| Public Attributes | |
| [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > \* | [buffer](#a98ec39aa072305634595929687d2d9c8) |
|  | The destination buffer to fill with audio data. |
| int | [startSample](#af510fcfceae007cdbad6dcbcb1802475) |
|  | The first sample in the buffer from which the callback is expected to write data. |
| int | [numSamples](#a3e7876c35a0a4c1567b9f58e3617c958) |
|  | The number of samples in the buffer which the callback is expected to fill with data. |

## Constructors and Destructors

## [◆](#ab684ece952c9d6700acd00a991912cfb)AudioSourceChannelInfo() [1/3]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::AudioSourceChannelInfo::AudioSourceChannelInfo | ( |  | ) |  | | default |

Creates an uninitialised [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock().").

## [◆](#a016f5cb9924cd5224584c2ebcdb78ef4)AudioSourceChannelInfo() [2/3]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::AudioSourceChannelInfo::AudioSourceChannelInfo | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > \* | *bufferToUse*, | |  |  | int | *startSampleOffset*, | |  |  | int | *numSamplesToUse* ) | | inlinenoexcept |

Creates an [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock().").

References [buffer](#a98ec39aa072305634595929687d2d9c8), [numSamples](#a3e7876c35a0a4c1567b9f58e3617c958), and [startSample](#af510fcfceae007cdbad6dcbcb1802475).

## [◆](#a9fa91536ebf13996f69c15c67f2aa65f)AudioSourceChannelInfo() [3/3]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::AudioSourceChannelInfo::AudioSourceChannelInfo | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > & | *bufferToUse* | ) |  | | inlineexplicitnoexcept |

Creates an [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock().") that uses the whole of a buffer.

Note that the buffer provided must not be deleted while the [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html "Used by AudioSource::getNextAudioBlock().") is still using it.

References [buffer](#a98ec39aa072305634595929687d2d9c8), [numSamples](#a3e7876c35a0a4c1567b9f58e3617c958), and [startSample](#af510fcfceae007cdbad6dcbcb1802475).

## Member Functions

## [◆](#a7cf516936c955df6539adcb139e66635)clearActiveBufferRegion()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::AudioSourceChannelInfo::clearActiveBufferRegion | ( |  | ) | const | | inline |

Convenient method to clear the buffer if the source is not producing any data.

References [buffer](#a98ec39aa072305634595929687d2d9c8), [numSamples](#a3e7876c35a0a4c1567b9f58e3617c958), and [startSample](#af510fcfceae007cdbad6dcbcb1802475).

## Member Data Documentation

## [◆](#a98ec39aa072305634595929687d2d9c8)buffer

|  |
| --- |
| [AudioBuffer](classjuce_1_1AudioBuffer.html)<float>\* juce::AudioSourceChannelInfo::buffer |

The destination buffer to fill with audio data.

When the [AudioSource::getNextAudioBlock()](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.") method is called, the active section of this buffer should be filled with whatever output the source produces.

Only the samples specified by the startSample and numSamples members of this structure should be affected by the call.

The contents of the buffer when it is passed to the [AudioSource::getNextAudioBlock()](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data.") method can be treated as the input if the source is performing some kind of filter operation, but should be cleared if this is not the case - the [clearActiveBufferRegion()](#a7cf516936c955df6539adcb139e66635 "Convenient method to clear the buffer if the source is not producing any data.") is a handy way of doing this.

The number of channels in the buffer could be anything, so the [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") must cope with this in whatever way is appropriate for its function.

Referenced by [AudioSourceChannelInfo()](#a9fa91536ebf13996f69c15c67f2aa65f), [AudioSourceChannelInfo()](#a016f5cb9924cd5224584c2ebcdb78ef4), and [clearActiveBufferRegion()](#a7cf516936c955df6539adcb139e66635).

## [◆](#af510fcfceae007cdbad6dcbcb1802475)startSample

|  |
| --- |
| int juce::AudioSourceChannelInfo::startSample |

The first sample in the buffer from which the callback is expected to write data.

Referenced by [AudioSourceChannelInfo()](#a9fa91536ebf13996f69c15c67f2aa65f), [AudioSourceChannelInfo()](#a016f5cb9924cd5224584c2ebcdb78ef4), and [clearActiveBufferRegion()](#a7cf516936c955df6539adcb139e66635).

## [◆](#a3e7876c35a0a4c1567b9f58e3617c958)numSamples

|  |
| --- |
| int juce::AudioSourceChannelInfo::numSamples |

The number of samples in the buffer which the callback is expected to fill with data.

Referenced by [AudioSourceChannelInfo()](#a9fa91536ebf13996f69c15c67f2aa65f), [AudioSourceChannelInfo()](#a016f5cb9924cd5224584c2ebcdb78ef4), and [clearActiveBufferRegion()](#a7cf516936c955df6539adcb139e66635).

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