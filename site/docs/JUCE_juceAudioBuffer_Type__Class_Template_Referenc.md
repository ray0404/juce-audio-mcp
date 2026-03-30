- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AudioBuffer](classjuce_1_1AudioBuffer.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1AudioBuffer-members.html)

juce::AudioBuffer< Type > Class Template Reference

## Detailed Description

template<typename Type>  
class juce::AudioBuffer< Type >

A multi-channel buffer containing floating point audio samples.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/buffers/[juce\_AudioSampleBuffer.h](juce__AudioSampleBuffer_8h.html)

|  |  |
| --- | --- |
| Public Types | |
| using | [SampleType](#abc26ea2231827e4b515fcc98fc47955c) = Type |
|  | This allows templated code that takes an [AudioBuffer](classjuce_1_1AudioBuffer.html "A multi-channel buffer containing floating point audio samples.") to access its sample type. |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) () noexcept |
|  | Creates an empty buffer with 0 channels and 0 length. |
|  | [AudioBuffer](#ae8ada9c810e30ccdd3305bfabbd59407) (int numChannelsToAllocate, int numSamplesToAllocate) |
|  | Creates a buffer with a specified number of channels and samples. |
|  | [AudioBuffer](#a1fad9e4e9f07ab1466b68ac30a1f37fe) (Type \*const \*dataToReferTo, int numChannelsToUse, int numSamples) |
|  | Creates a buffer using a pre-allocated block of memory. |
|  | [AudioBuffer](#a0b75bce14c65b33585c7200d2a749c1b) (Type \*const \*dataToReferTo, int numChannelsToUse, int startSample, int numSamples) |
|  | Creates a buffer using a pre-allocated block of memory. |
|  | [AudioBuffer](#a2f3e1e69bd1714e77cc8545e6f745e06) (const AudioBuffer &other) |
|  | Copies another buffer. |
| [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) & | [operator=](#a9d916d6ef1271fb21b17af6f4d82420b) (const [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) &other) |
|  | Copies another buffer onto this one. |
|  | [~AudioBuffer](#a6698668665142b1de320cd210dc6cf01) ()=default |
|  | Destructor. |
|  | [AudioBuffer](#ab8e2c916e7044c48ad8a7f2aa1baeaae) (AudioBuffer &&other) noexcept |
|  | Move constructor. |
| [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) & | [operator=](#a92679055739d65bfb21e58fec64fbd9e) ([AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) &&other) noexcept |
|  | Move assignment. |
| int | [getNumChannels](#a552d5869a1380d2be8bd144dd1328a28) () const noexcept |
|  | Returns the number of channels of audio data that this buffer contains. |
| int | [getNumSamples](#a5bb7bb4739da628356e85e02f2e82eb5) () const noexcept |
|  | Returns the number of samples allocated in each of the buffer's channels. |
| const Type \* | [getReadPointer](#a90e93c621ec402fba9e734010257ed61) (int channelNumber) const noexcept |
|  | Returns a pointer to an array of read-only samples in one of the buffer's channels. |
| const Type \* | [getReadPointer](#a2ff88bcf5fc8d99c09095add4ef32618) (int channelNumber, int sampleIndex) const noexcept |
|  | Returns a pointer to an array of read-only samples in one of the buffer's channels. |
| Type \* | [getWritePointer](#a44a51d08dcb5ce768fa34bbd39eac91c) (int channelNumber) noexcept |
|  | Returns a writeable pointer to one of the buffer's channels. |
| Type \* | [getWritePointer](#a5b04fea66b214bd08d441e961b5444ea) (int channelNumber, int sampleIndex) noexcept |
|  | Returns a writeable pointer to one of the buffer's channels. |
| const Type \*const \* | [getArrayOfReadPointers](#aa2992b5e3c22a1e3cbcc127166e5c31f) () const noexcept |
|  | Returns an array of pointers to the channels in the buffer. |
| Type \*const \* | [getArrayOfWritePointers](#ac4f533d762e695fa36cf7c40635d96aa) () noexcept |
|  | Returns an array of pointers to the channels in the buffer. |
| void | [setSize](#a11eff7c5108f1241e7e754ca4634bb15) (int newNumChannels, int newNumSamples, bool keepExistingContent=false, bool clearExtraSpace=false, bool avoidReallocating=false) |
|  | Changes the buffer's size or number of channels. |
| void | [setDataToReferTo](#a9e07fb86b0e663a3a36a5ece4ab0db44) (Type \*const \*dataToReferTo, int newNumChannels, int newStartSample, int newNumSamples) |
|  | Makes this buffer point to a pre-allocated set of channel data arrays. |
| void | [setDataToReferTo](#ab309a85a8b23cc4e48cb161dcc4067e4) (Type \*const \*dataToReferTo, int newNumChannels, int newNumSamples) |
|  | Makes this buffer point to a pre-allocated set of channel data arrays. |
| template<typename OtherType> | |
| void | [makeCopyOf](#a33915be6760123b9f682f638116c593f) (const [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4)< OtherType > &other, bool avoidReallocating=false) |
|  | Resizes this buffer to match the given one, and copies all of its content across. |
| void | [clear](#a5f4c9ee4ad7a0f02edb709ab22bcdd61) () noexcept |
|  | Clears all the samples in all channels and marks the buffer as cleared. |
| void | [clear](#ad339b2e3f626d616bcf0d5c150f047e6) (int startSample, int numSamples) noexcept |
|  | Clears a specified region of all the channels. |
| void | [clear](#a605a7aa5292261344f58a2d6f9fa28fb) (int channel, int startSample, int numSamples) noexcept |
|  | Clears a specified region of just one channel. |
| bool | [hasBeenCleared](#a8efa6406747894430f1416335ac34710) () const noexcept |
|  | Returns true if the buffer has been entirely cleared. |
| void | [setNotClear](#a35c1a4a688d402be8799e562a5caf1cb) () noexcept |
|  | Forces the internal cleared flag of the buffer to false. |
| Type | [getSample](#a211bf6d31642ffd746ee4f58d6cc6aa1) (int channel, int sampleIndex) const noexcept |
|  | Returns a sample from the buffer. |
| void | [setSample](#a839f72fa71b7da293306aef58443fae2) (int destChannel, int destSample, Type newValue) noexcept |
|  | Sets a sample in the buffer. |
| void | [addSample](#a3e9d8ac55b314900448350b18e35a69a) (int destChannel, int destSample, Type valueToAdd) noexcept |
|  | Adds a value to a sample in the buffer. |
| void | [applyGain](#af94d604ed2443d6a064c5e485acb9696) (int channel, int startSample, int numSamples, Type gain) noexcept |
|  | Applies a gain multiple to a region of one channel. |
| void | [applyGain](#a36e3e96e93957940af7c5b61e2fe6867) (int startSample, int numSamples, Type gain) noexcept |
|  | Applies a gain multiple to a region of all the channels. |
| void | [applyGain](#a2cd37e3f2d1a2475b5ba4f5d6b570dcd) (Type gain) noexcept |
|  | Applies a gain multiple to all the audio data. |
| void | [applyGainRamp](#a673daec6c68866605c0421466d0b144a) (int channel, int startSample, int numSamples, Type startGain, Type endGain) noexcept |
|  | Applies a range of gains to a region of a channel. |
| void | [applyGainRamp](#af21b805c4cd4693cbbdc8499ea8d4638) (int startSample, int numSamples, Type startGain, Type endGain) noexcept |
|  | Applies a range of gains to a region of all channels. |
| void | [addFrom](#a83d8744d085b74c9d9d5722539bfeef8) (int destChannel, int destStartSample, const [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) &source, int sourceChannel, int sourceStartSample, int numSamples, Type gainToApplyToSource=Type(1)) noexcept |
|  | Adds samples from another buffer to this one. |
| void | [addFrom](#af1cfeae4e50f8abcfedf130c5021b377) (int destChannel, int destStartSample, const Type \*source, int numSamples, Type gainToApplyToSource=Type(1)) noexcept |
|  | Adds samples from an array of floats to one of the channels. |
| void | [addFromWithRamp](#a74e87ddca4fee803cfbf0ecfa55ef53f) (int destChannel, int destStartSample, const Type \*source, int numSamples, Type startGain, Type endGain) noexcept |
|  | Adds samples from an array of floats, applying a gain ramp to them. |
| void | [copyFrom](#a6ecf724b9b3b123c0ed411dea5ea54da) (int destChannel, int destStartSample, const [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) &source, int sourceChannel, int sourceStartSample, int numSamples) noexcept |
|  | Copies samples from another buffer to this one. |
| void | [copyFrom](#a47c84700e6290b93b2ce3258f2ffe963) (int destChannel, int destStartSample, const Type \*source, int numSamples) noexcept |
|  | Copies samples from an array of floats into one of the channels. |
| void | [copyFrom](#a65330417783502a3e162a43ec7941f01) (int destChannel, int destStartSample, const Type \*source, int numSamples, Type gain) noexcept |
|  | Copies samples from an array of floats into one of the channels, applying a gain to it. |
| void | [copyFromWithRamp](#a3de64aa6f3d9fe7b5e303de8c8af76d4) (int destChannel, int destStartSample, const Type \*source, int numSamples, Type startGain, Type endGain) noexcept |
|  | Copies samples from an array of floats into one of the channels, applying a gain ramp. |
| [Range](classjuce_1_1Range.html)< Type > | [findMinMax](#a2d717ef40721e47ddf280d998d322984) (int channel, int startSample, int numSamples) const noexcept |
|  | Returns a [Range](classjuce_1_1Range.html "A general-purpose range object, that simply represents any linear range with a start and end point.") indicating the lowest and highest sample values in a given section. |
| Type | [getMagnitude](#a17fbbd33f2933e03ef43400e65adb68a) (int channel, int startSample, int numSamples) const noexcept |
|  | Finds the highest absolute sample value within a region of a channel. |
| Type | [getMagnitude](#a7a868cc4d72de67b1326e59a61f2e41f) (int startSample, int numSamples) const noexcept |
|  | Finds the highest absolute sample value within a region on all channels. |
| Type | [getRMSLevel](#a428c8315cb6e58687d9c611dc25eb9f1) (int channel, int startSample, int numSamples) const noexcept |
|  | Returns the root mean squared level for a region of a channel. |
| void | [reverse](#a7c33b8bb07cc63edf4371e250cf2befa) (int channel, int startSample, int numSamples) const noexcept |
|  | Reverses a part of a channel. |
| void | [reverse](#a740be8d22d29f4705fcd97a132c6d3d6) (int startSample, int numSamples) const noexcept |
|  | Reverses a part of the buffer. |

## Member Typedef Documentation

## [◆](#abc26ea2231827e4b515fcc98fc47955c)SampleType

template<typename Type>

|  |
| --- |
| using [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::SampleType = Type |

This allows templated code that takes an [AudioBuffer](classjuce_1_1AudioBuffer.html "A multi-channel buffer containing floating point audio samples.") to access its sample type.

## Constructors and Destructors

## [◆](#acdfbeb0896ba412b950d5b2b29b88ef4)AudioBuffer() [1/6]

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::AudioBuffer | ( |  | ) |  | | inlinenoexcept |

Creates an empty buffer with 0 channels and 0 length.

## [◆](#ae8ada9c810e30ccdd3305bfabbd59407)AudioBuffer() [2/6]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::AudioBuffer | ( | int | *numChannelsToAllocate*, | |  |  | int | *numSamplesToAllocate* ) | | inline |

Creates a buffer with a specified number of channels and samples.

The contents of the buffer will initially be undefined, so use [clear()](#a5f4c9ee4ad7a0f02edb709ab22bcdd61 "Clears all the samples in all channels and marks the buffer as cleared.") to set all the samples to zero.

The buffer will allocate its memory internally, and this will be released when the buffer is deleted. If the memory can't be allocated, this will throw a std::bad\_alloc exception.

## [◆](#a1fad9e4e9f07ab1466b68ac30a1f37fe)AudioBuffer() [3/6]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::AudioBuffer | ( | Type \*const \* | *dataToReferTo*, | |  |  | int | *numChannelsToUse*, | |  |  | int | *numSamples* ) | | inline |

Creates a buffer using a pre-allocated block of memory.

Note that if the buffer is resized or its number of channels is changed, it will re-allocate memory internally and copy the existing data to this new area, so it will then stop directly addressing this memory.

Parameters
:   |  |  |
    | --- | --- |
    | dataToReferTo | a pre-allocated array containing pointers to the data for each channel that should be used by this buffer. The buffer will only refer to this memory, it won't try to delete it when the buffer is deleted or resized. |
    | numChannelsToUse | the number of channels to use - this must correspond to the number of elements in the array passed in |
    | numSamples | the number of samples to use - this must correspond to the size of the arrays passed in |

## [◆](#a0b75bce14c65b33585c7200d2a749c1b)AudioBuffer() [4/6]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::AudioBuffer | ( | Type \*const \* | *dataToReferTo*, | |  |  | int | *numChannelsToUse*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | inline |

Creates a buffer using a pre-allocated block of memory.

Note that if the buffer is resized or its number of channels is changed, it will re-allocate memory internally and copy the existing data to this new area, so it will then stop directly addressing this memory.

Parameters
:   |  |  |
    | --- | --- |
    | dataToReferTo | a pre-allocated array containing pointers to the data for each channel that should be used by this buffer. The buffer will only refer to this memory, it won't try to delete it when the buffer is deleted or resized. |
    | numChannelsToUse | the number of channels to use - this must correspond to the number of elements in the array passed in |
    | startSample | the offset within the arrays at which the data begins |
    | numSamples | the number of samples to use - this must correspond to the size of the arrays passed in |

## [◆](#a2f3e1e69bd1714e77cc8545e6f745e06)AudioBuffer() [5/6]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::AudioBuffer | ( | const AudioBuffer< Type > & | *other* | ) |  | | inline |

Copies another buffer.

This buffer will make its own copy of the other's data, unless the buffer was created using an external data buffer, in which case both buffers will just point to the same shared block of data.

## [◆](#a6698668665142b1de320cd210dc6cf01)~AudioBuffer()

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::~[AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) | ( |  | ) |  | | default |

Destructor.

This will free any memory allocated by the buffer.

## [◆](#ab8e2c916e7044c48ad8a7f2aa1baeaae)AudioBuffer() [6/6]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::AudioBuffer | ( | AudioBuffer< Type > && | *other* | ) |  | | inlinenoexcept |

Move constructor.

## Member Functions

## [◆](#a9d916d6ef1271fb21b17af6f4d82420b)operator=() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) & [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::operator= | ( | const [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4)< Type > & | *other* | ) |  | | inline |

Copies another buffer onto this one.

This buffer's size will be changed to that of the other buffer.

## [◆](#a92679055739d65bfb21e58fec64fbd9e)operator=() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4) & [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::operator= | ( | [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4)< Type > && | *other* | ) |  | | inlinenoexcept |

Move assignment.

## [◆](#a552d5869a1380d2be8bd144dd1328a28)getNumChannels()

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getNumChannels | ( |  | ) | const | | inlinenoexcept |

Returns the number of channels of audio data that this buffer contains.

See also
:   [getNumSamples](#a5bb7bb4739da628356e85e02f2e82eb5 "Returns the number of samples allocated in each of the buffer's channels."), [getReadPointer](#a90e93c621ec402fba9e734010257ed61 "Returns a pointer to an array of read-only samples in one of the buffer's channels."), [getWritePointer](#a44a51d08dcb5ce768fa34bbd39eac91c "Returns a writeable pointer to one of the buffer's channels.")

Referenced by [juce::ADSR::applyEnvelopeToBuffer()](classjuce_1_1ADSR.html#ae929532a0f6f8d5e891e6cadc923c665), [juce::AudioBuffer< float >::makeCopyOf()](#a33915be6760123b9f682f638116c593f), [juce::AudioBuffer< float >::operator=()](#a9d916d6ef1271fb21b17af6f4d82420b), and [juce::operator==()](namespacejuce.html#ad8f2ae9ddea363b79a3ff5d94d5ba1d9).

## [◆](#a5bb7bb4739da628356e85e02f2e82eb5)getNumSamples()

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getNumSamples | ( |  | ) | const | | inlinenoexcept |

Returns the number of samples allocated in each of the buffer's channels.

See also
:   [getNumChannels](#a552d5869a1380d2be8bd144dd1328a28 "Returns the number of channels of audio data that this buffer contains."), [getReadPointer](#a90e93c621ec402fba9e734010257ed61 "Returns a pointer to an array of read-only samples in one of the buffer's channels."), [getWritePointer](#a44a51d08dcb5ce768fa34bbd39eac91c "Returns a writeable pointer to one of the buffer's channels.")

Referenced by [juce::ADSR::applyEnvelopeToBuffer()](classjuce_1_1ADSR.html#ae929532a0f6f8d5e891e6cadc923c665), [juce::AudioProcessor::getBusBuffer()](classjuce_1_1AudioProcessor.html#aef002f57a161ef00cf6134c6229b649b), [juce::AudioBuffer< float >::makeCopyOf()](#a33915be6760123b9f682f638116c593f), and [juce::AudioBuffer< float >::operator=()](#a9d916d6ef1271fb21b17af6f4d82420b).

## [◆](#a90e93c621ec402fba9e734010257ed61)getReadPointer() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | const Type \* [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getReadPointer | ( | int | *channelNumber* | ) | const | | inlinenoexcept |

Returns a pointer to an array of read-only samples in one of the buffer's channels.

For speed, this doesn't check whether the channel number is out of range, so be careful when using it!

If you need to write to the data, do NOT call this method and const\_cast the result! Instead, you must call getWritePointer so that the buffer knows you're planning on modifying the data.

Referenced by [juce::AudioBuffer< float >::makeCopyOf()](#a33915be6760123b9f682f638116c593f).

## [◆](#a2ff88bcf5fc8d99c09095add4ef32618)getReadPointer() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | const Type \* [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getReadPointer | ( | int | *channelNumber*, | |  |  | int | *sampleIndex* ) const | | inlinenoexcept |

Returns a pointer to an array of read-only samples in one of the buffer's channels.

For speed, this doesn't check whether the channel number or index are out of range, so be careful when using it!

If you need to write to the data, do NOT call this method and const\_cast the result! Instead, you must call getWritePointer so that the buffer knows you're planning on modifying the data.

## [◆](#a44a51d08dcb5ce768fa34bbd39eac91c)getWritePointer() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | Type \* [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getWritePointer | ( | int | *channelNumber* | ) |  | | inlinenoexcept |

Returns a writeable pointer to one of the buffer's channels.

For speed, this doesn't check whether the channel number is out of range, so be careful when using it!

Note that if you're not planning on writing to the data, you should always use getReadPointer instead.

This will mark the buffer as not cleared and the hasBeenCleared method will return false after this call. If you retain this write pointer and write some data to the buffer after calling its clear method, subsequent clear calls will do nothing. To avoid this either call this method each time you need to write data, or use the setNotClear method to force the internal cleared flag to false.

See also
:   [setNotClear](#a35c1a4a688d402be8799e562a5caf1cb "Forces the internal cleared flag of the buffer to false.")

Referenced by [juce::ADSR::applyEnvelopeToBuffer()](classjuce_1_1ADSR.html#ae929532a0f6f8d5e891e6cadc923c665).

## [◆](#a5b04fea66b214bd08d441e961b5444ea)getWritePointer() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type \* [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getWritePointer | ( | int | *channelNumber*, | |  |  | int | *sampleIndex* ) | | inlinenoexcept |

Returns a writeable pointer to one of the buffer's channels.

For speed, this doesn't check whether the channel number or index are out of range, so be careful when using it!

Note that if you're not planning on writing to the data, you should use getReadPointer instead.

This will mark the buffer as not cleared and the hasBeenCleared method will return false after this call. If you retain this write pointer and write some data to the buffer after calling its clear method, subsequent clear calls will do nothing. To avoid this either call this method each time you need to write data, or use the setNotClear method to force the internal cleared flag to false.

See also
:   [setNotClear](#a35c1a4a688d402be8799e562a5caf1cb "Forces the internal cleared flag of the buffer to false.")

## [◆](#aa2992b5e3c22a1e3cbcc127166e5c31f)getArrayOfReadPointers()

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | const Type \*const \* [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getArrayOfReadPointers | ( |  | ) | const | | inlinenoexcept |

Returns an array of pointers to the channels in the buffer.

Don't modify any of the pointers that are returned, and bear in mind that these will become invalid if the buffer is resized.

## [◆](#ac4f533d762e695fa36cf7c40635d96aa)getArrayOfWritePointers()

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | Type \*const \* [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getArrayOfWritePointers | ( |  | ) |  | | inlinenoexcept |

Returns an array of pointers to the channels in the buffer.

Don't modify any of the pointers that are returned, and bear in mind that these will become invalid if the buffer is resized.

This will mark the buffer as not cleared and the hasBeenCleared method will return false after this call. If you retain this write pointer and write some data to the buffer after calling its clear method, subsequent clear calls will do nothing. To avoid this either call this method each time you need to write data, or use the setNotClear method to force the internal cleared flag to false.

See also
:   [setNotClear](#a35c1a4a688d402be8799e562a5caf1cb "Forces the internal cleared flag of the buffer to false.")

Referenced by [juce::AudioProcessor::getBusBuffer()](classjuce_1_1AudioProcessor.html#aef002f57a161ef00cf6134c6229b649b).

## [◆](#a11eff7c5108f1241e7e754ca4634bb15)setSize()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::setSize | ( | int | *newNumChannels*, | |  |  | int | *newNumSamples*, | |  |  | bool | *keepExistingContent* = false, | |  |  | bool | *clearExtraSpace* = false, | |  |  | bool | *avoidReallocating* = false ) | | inline |

Changes the buffer's size or number of channels.

This can expand or contract the buffer's length, and add or remove channels.

Note that if keepExistingContent and avoidReallocating are both true, then it will only avoid reallocating if neither the channel count or length in samples increase.

If the required memory can't be allocated, this will throw a std::bad\_alloc exception.

Parameters
:   |  |  |
    | --- | --- |
    | newNumChannels | the new number of channels. |
    | newNumSamples | the new number of samples. |
    | keepExistingContent | if this is true, it will try to preserve as much of the old data as it can in the new buffer. |
    | clearExtraSpace | if this is true, then any extra channels or space that is allocated will also be cleared. If false, then this space is left uninitialised. |
    | avoidReallocating | if this is true, then changing the buffer's size won't reduce the amount of memory that is currently allocated (but it will still increase it if the new size is bigger than the amount it currently has). If this is false, then a new allocation will be done so that the buffer uses the minimum amount of memory that it needs. |

Referenced by [juce::AudioBuffer< float >::makeCopyOf()](#a33915be6760123b9f682f638116c593f), and [juce::AudioBuffer< float >::operator=()](#a9d916d6ef1271fb21b17af6f4d82420b).

## [◆](#a9e07fb86b0e663a3a36a5ece4ab0db44)setDataToReferTo() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::setDataToReferTo | ( | Type \*const \* | *dataToReferTo*, | |  |  | int | *newNumChannels*, | |  |  | int | *newStartSample*, | |  |  | int | *newNumSamples* ) | | inline |

Makes this buffer point to a pre-allocated set of channel data arrays.

There's also a constructor that lets you specify arrays like this, but this lets you change the channels dynamically.

Note that if the buffer is resized or its number of channels is changed, it will re-allocate memory internally and copy the existing data to this new area, so it will then stop directly addressing this memory.

The hasBeenCleared method will return false after this call.

Parameters
:   |  |  |
    | --- | --- |
    | dataToReferTo | a pre-allocated array containing pointers to the data for each channel that should be used by this buffer. The buffer will only refer to this memory, it won't try to delete it when the buffer is deleted or resized. |
    | newNumChannels | the number of channels to use - this must correspond to the number of elements in the array passed in |
    | newStartSample | the offset within the arrays at which the data begins |
    | newNumSamples | the number of samples to use - this must correspond to the size of the arrays passed in |

Referenced by [juce::AudioBuffer< float >::setDataToReferTo()](#ab309a85a8b23cc4e48cb161dcc4067e4).

## [◆](#ab309a85a8b23cc4e48cb161dcc4067e4)setDataToReferTo() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::setDataToReferTo | ( | Type \*const \* | *dataToReferTo*, | |  |  | int | *newNumChannels*, | |  |  | int | *newNumSamples* ) | | inline |

Makes this buffer point to a pre-allocated set of channel data arrays.

There's also a constructor that lets you specify arrays like this, but this lets you change the channels dynamically.

Note that if the buffer is resized or its number of channels is changed, it will re-allocate memory internally and copy the existing data to this new area, so it will then stop directly addressing this memory.

The hasBeenCleared method will return false after this call.

Parameters
:   |  |  |
    | --- | --- |
    | dataToReferTo | a pre-allocated array containing pointers to the data for each channel that should be used by this buffer. The buffer will only refer to this memory, it won't try to delete it when the buffer is deleted or resized. |
    | newNumChannels | the number of channels to use - this must correspond to the number of elements in the array passed in |
    | newNumSamples | the number of samples to use - this must correspond to the size of the arrays passed in |

## [◆](#a33915be6760123b9f682f638116c593f)makeCopyOf()

template<typename Type>

template<typename OtherType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::makeCopyOf | ( | const [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4)< OtherType > & | *other*, | |  |  | bool | *avoidReallocating* = false ) | | inline |

Resizes this buffer to match the given one, and copies all of its content across.

The source buffer can contain a different floating point type, so this can be used to convert between 32 and 64 bit float buffer types.

The hasBeenCleared method will return false after this call if the other buffer contains data.

## [◆](#a5f4c9ee4ad7a0f02edb709ab22bcdd61)clear() [1/3]

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::clear | ( |  | ) |  | | inlinenoexcept |

Clears all the samples in all channels and marks the buffer as cleared.

This method will do nothing if the buffer has been marked as cleared (i.e. the hasBeenCleared method returns true.)

See also
:   [hasBeenCleared](#a8efa6406747894430f1416335ac34710 "Returns true if the buffer has been entirely cleared."), [setNotClear](#a35c1a4a688d402be8799e562a5caf1cb "Forces the internal cleared flag of the buffer to false.")

Referenced by [juce::ADSR::applyEnvelopeToBuffer()](classjuce_1_1ADSR.html#ae929532a0f6f8d5e891e6cadc923c665), [juce::AudioBuffer< float >::AudioBuffer()](#a2f3e1e69bd1714e77cc8545e6f745e06), [juce::AudioBuffer< float >::makeCopyOf()](#a33915be6760123b9f682f638116c593f), and [juce::AudioBuffer< float >::operator=()](#a9d916d6ef1271fb21b17af6f4d82420b).

## [◆](#ad339b2e3f626d616bcf0d5c150f047e6)clear() [2/3]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::clear | ( | int | *startSample*, | |  |  | int | *numSamples* ) | | inlinenoexcept |

Clears a specified region of all the channels.

This will mark the buffer as cleared if the entire buffer contents are cleared.

For speed, this doesn't check whether the channel and sample number are in-range, so be careful!

This method will do nothing if the buffer has been marked as cleared (i.e. the hasBeenCleared method returns true.)

See also
:   [hasBeenCleared](#a8efa6406747894430f1416335ac34710 "Returns true if the buffer has been entirely cleared."), [setNotClear](#a35c1a4a688d402be8799e562a5caf1cb "Forces the internal cleared flag of the buffer to false.")

## [◆](#a605a7aa5292261344f58a2d6f9fa28fb)clear() [3/3]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::clear | ( | int | *channel*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | inlinenoexcept |

Clears a specified region of just one channel.

For speed, this doesn't check whether the channel and sample number are in-range, so be careful!

This method will do nothing if the buffer has been marked as cleared (i.e. the hasBeenCleared method returns true.)

See also
:   [hasBeenCleared](#a8efa6406747894430f1416335ac34710 "Returns true if the buffer has been entirely cleared."), [setNotClear](#a35c1a4a688d402be8799e562a5caf1cb "Forces the internal cleared flag of the buffer to false.")

## [◆](#a8efa6406747894430f1416335ac34710)hasBeenCleared()

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::hasBeenCleared | ( |  | ) | const | | inlinenoexcept |

Returns true if the buffer has been entirely cleared.

Note that this does not actually measure the contents of the buffer - it simply returns a flag that is set when the buffer is cleared, and which is reset whenever functions like getWritePointer are invoked. That means the method is quick, but it may return false negatives when in fact the buffer is still empty.

Referenced by [juce::AudioBuffer< float >::makeCopyOf()](#a33915be6760123b9f682f638116c593f).

## [◆](#a35c1a4a688d402be8799e562a5caf1cb)setNotClear()

template<typename Type>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::setNotClear | ( |  | ) |  | | inlinenoexcept |

Forces the internal cleared flag of the buffer to false.

This may be useful in the case where you are holding on to a write pointer and call the clear method before writing some data. You can then use this method to mark the buffer as containing data so that subsequent clear calls will succeed. However a better solution is to call getWritePointer each time you need to write data.

## [◆](#a211bf6d31642ffd746ee4f58d6cc6aa1)getSample()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getSample | ( | int | *channel*, | |  |  | int | *sampleIndex* ) const | | inlinenoexcept |

Returns a sample from the buffer.

The channel and index are not checked - they are expected to be in-range. If not, an assertion will be thrown, but in a release build, you're into 'undefined behaviour' territory.

## [◆](#a839f72fa71b7da293306aef58443fae2)setSample()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::setSample | ( | int | *destChannel*, | |  |  | int | *destSample*, | |  |  | Type | *newValue* ) | | inlinenoexcept |

Sets a sample in the buffer.

The channel and index are not checked - they are expected to be in-range. If not, an assertion will be thrown, but in a release build, you're into 'undefined behaviour' territory.

The hasBeenCleared method will return false after this call.

## [◆](#a3e9d8ac55b314900448350b18e35a69a)addSample()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::addSample | ( | int | *destChannel*, | |  |  | int | *destSample*, | |  |  | Type | *valueToAdd* ) | | inlinenoexcept |

Adds a value to a sample in the buffer.

The channel and index are not checked - they are expected to be in-range. If not, an assertion will be thrown, but in a release build, you're into 'undefined behaviour' territory.

The hasBeenCleared method will return false after this call.

## [◆](#af94d604ed2443d6a064c5e485acb9696)applyGain() [1/3]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::applyGain | ( | int | *channel*, | |  |  | int | *startSample*, | |  |  | int | *numSamples*, | |  |  | Type | *gain* ) | | inlinenoexcept |

Applies a gain multiple to a region of one channel.

For speed, this doesn't check whether the channel and sample number are in-range, so be careful!

Referenced by [juce::ADSR::applyEnvelopeToBuffer()](classjuce_1_1ADSR.html#ae929532a0f6f8d5e891e6cadc923c665), and [juce::AudioBuffer< float >::applyGain()](#a2cd37e3f2d1a2475b5ba4f5d6b570dcd).

## [◆](#a36e3e96e93957940af7c5b61e2fe6867)applyGain() [2/3]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::applyGain | ( | int | *startSample*, | |  |  | int | *numSamples*, | |  |  | Type | *gain* ) | | inlinenoexcept |

Applies a gain multiple to a region of all the channels.

For speed, this doesn't check whether the sample numbers are in-range, so be careful!

## [◆](#a2cd37e3f2d1a2475b5ba4f5d6b570dcd)applyGain() [3/3]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::applyGain | ( | Type | *gain* | ) |  | | inlinenoexcept |

Applies a gain multiple to all the audio data.

## [◆](#a673daec6c68866605c0421466d0b144a)applyGainRamp() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::applyGainRamp | ( | int | *channel*, | |  |  | int | *startSample*, | |  |  | int | *numSamples*, | |  |  | Type | *startGain*, | |  |  | Type | *endGain* ) | | inlinenoexcept |

Applies a range of gains to a region of a channel.

The gain that is applied to each sample will vary from startGain on the first sample to endGain on the last Sample, so it can be used to do basic fades.

For speed, this doesn't check whether the sample numbers are in-range, so be careful!

## [◆](#af21b805c4cd4693cbbdc8499ea8d4638)applyGainRamp() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::applyGainRamp | ( | int | *startSample*, | |  |  | int | *numSamples*, | |  |  | Type | *startGain*, | |  |  | Type | *endGain* ) | | inlinenoexcept |

Applies a range of gains to a region of all channels.

The gain that is applied to each sample will vary from startGain on the first sample to endGain on the last Sample, so it can be used to do basic fades.

For speed, this doesn't check whether the sample numbers are in-range, so be careful!

## [◆](#a83d8744d085b74c9d9d5722539bfeef8)addFrom() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::addFrom | ( | int | *destChannel*, | |  |  | int | *destStartSample*, | |  |  | const [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4)< Type > & | *source*, | |  |  | int | *sourceChannel*, | |  |  | int | *sourceStartSample*, | |  |  | int | *numSamples*, | |  |  | Type | *gainToApplyToSource* = Type (1) ) | | inlinenoexcept |

Adds samples from another buffer to this one.

The hasBeenCleared method will return false after this call if samples have been added.

Parameters
:   |  |  |
    | --- | --- |
    | destChannel | the channel within this buffer to add the samples to |
    | destStartSample | the start sample within this buffer's channel |
    | source | the source buffer to add from |
    | sourceChannel | the channel within the source buffer to read from |
    | sourceStartSample | the offset within the source buffer's channel to start reading samples from |
    | numSamples | the number of samples to process |
    | gainToApplyToSource | an optional gain to apply to the source samples before they are added to this buffer's samples |

See also
:   [copyFrom](#a6ecf724b9b3b123c0ed411dea5ea54da "Copies samples from another buffer to this one.")

## [◆](#af1cfeae4e50f8abcfedf130c5021b377)addFrom() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::addFrom | ( | int | *destChannel*, | |  |  | int | *destStartSample*, | |  |  | const Type \* | *source*, | |  |  | int | *numSamples*, | |  |  | Type | *gainToApplyToSource* = Type (1) ) | | inlinenoexcept |

Adds samples from an array of floats to one of the channels.

The hasBeenCleared method will return false after this call if samples have been added.

Parameters
:   |  |  |
    | --- | --- |
    | destChannel | the channel within this buffer to add the samples to |
    | destStartSample | the start sample within this buffer's channel |
    | source | the source data to use |
    | numSamples | the number of samples to process |
    | gainToApplyToSource | an optional gain to apply to the source samples before they are added to this buffer's samples |

See also
:   [copyFrom](#a6ecf724b9b3b123c0ed411dea5ea54da "Copies samples from another buffer to this one.")

## [◆](#a74e87ddca4fee803cfbf0ecfa55ef53f)addFromWithRamp()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::addFromWithRamp | ( | int | *destChannel*, | |  |  | int | *destStartSample*, | |  |  | const Type \* | *source*, | |  |  | int | *numSamples*, | |  |  | Type | *startGain*, | |  |  | Type | *endGain* ) | | inlinenoexcept |

Adds samples from an array of floats, applying a gain ramp to them.

The hasBeenCleared method will return false after this call if samples have been added.

Parameters
:   |  |  |
    | --- | --- |
    | destChannel | the channel within this buffer to add the samples to |
    | destStartSample | the start sample within this buffer's channel |
    | source | the source data to use |
    | numSamples | the number of samples to process |
    | startGain | the gain to apply to the first sample (this is multiplied with the source samples before they are added to this buffer) |
    | endGain | The gain that would apply to the sample after the final sample. The gain that applies to the final sample is (numSamples - 1) / numSamples \* (endGain - startGain). This ensures a continuous ramp when supplying the same value in endGain and startGain in subsequent blocks. The gain is linearly interpolated between the first and last samples. |

## [◆](#a6ecf724b9b3b123c0ed411dea5ea54da)copyFrom() [1/3]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::copyFrom | ( | int | *destChannel*, | |  |  | int | *destStartSample*, | |  |  | const [AudioBuffer](#acdfbeb0896ba412b950d5b2b29b88ef4)< Type > & | *source*, | |  |  | int | *sourceChannel*, | |  |  | int | *sourceStartSample*, | |  |  | int | *numSamples* ) | | inlinenoexcept |

Copies samples from another buffer to this one.

Parameters
:   |  |  |
    | --- | --- |
    | destChannel | the channel within this buffer to copy the samples to |
    | destStartSample | the start sample within this buffer's channel |
    | source | the source buffer to read from |
    | sourceChannel | the channel within the source buffer to read from |
    | sourceStartSample | the offset within the source buffer's channel to start reading samples from |
    | numSamples | the number of samples to process |

See also
:   [addFrom](#a83d8744d085b74c9d9d5722539bfeef8 "Adds samples from another buffer to this one.")

## [◆](#a47c84700e6290b93b2ce3258f2ffe963)copyFrom() [2/3]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::copyFrom | ( | int | *destChannel*, | |  |  | int | *destStartSample*, | |  |  | const Type \* | *source*, | |  |  | int | *numSamples* ) | | inlinenoexcept |

Copies samples from an array of floats into one of the channels.

The hasBeenCleared method will return false after this call if samples have been copied.

Parameters
:   |  |  |
    | --- | --- |
    | destChannel | the channel within this buffer to copy the samples to |
    | destStartSample | the start sample within this buffer's channel |
    | source | the source buffer to read from |
    | numSamples | the number of samples to process |

See also
:   [addFrom](#a83d8744d085b74c9d9d5722539bfeef8 "Adds samples from another buffer to this one.")

## [◆](#a65330417783502a3e162a43ec7941f01)copyFrom() [3/3]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::copyFrom | ( | int | *destChannel*, | |  |  | int | *destStartSample*, | |  |  | const Type \* | *source*, | |  |  | int | *numSamples*, | |  |  | Type | *gain* ) | | inlinenoexcept |

Copies samples from an array of floats into one of the channels, applying a gain to it.

The hasBeenCleared method will return false after this call if samples have been copied.

Parameters
:   |  |  |
    | --- | --- |
    | destChannel | the channel within this buffer to copy the samples to |
    | destStartSample | the start sample within this buffer's channel |
    | source | the source buffer to read from |
    | numSamples | the number of samples to process |
    | gain | the gain to apply |

See also
:   [addFrom](#a83d8744d085b74c9d9d5722539bfeef8 "Adds samples from another buffer to this one.")

## [◆](#a3de64aa6f3d9fe7b5e303de8c8af76d4)copyFromWithRamp()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::copyFromWithRamp | ( | int | *destChannel*, | |  |  | int | *destStartSample*, | |  |  | const Type \* | *source*, | |  |  | int | *numSamples*, | |  |  | Type | *startGain*, | |  |  | Type | *endGain* ) | | inlinenoexcept |

Copies samples from an array of floats into one of the channels, applying a gain ramp.

The hasBeenCleared method will return false after this call if samples have been copied.

Parameters
:   |  |  |
    | --- | --- |
    | destChannel | the channel within this buffer to copy the samples to |
    | destStartSample | the start sample within this buffer's channel |
    | source | the source buffer to read from |
    | numSamples | the number of samples to process |
    | startGain | the gain to apply to the first sample (this is multiplied with the source samples before they are copied to this buffer) |
    | endGain | The gain that would apply to the sample after the final sample. The gain that applies to the final sample is (numSamples - 1) / numSamples \* (endGain - startGain). This ensures a continuous ramp when supplying the same value in endGain and startGain in subsequent blocks. The gain is linearly interpolated between the first and last samples. |

See also
:   [addFrom](#a83d8744d085b74c9d9d5722539bfeef8 "Adds samples from another buffer to this one.")

## [◆](#a2d717ef40721e47ddf280d998d322984)findMinMax()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [Range](classjuce_1_1Range.html)< Type > [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::findMinMax | ( | int | *channel*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) const | | inlinenoexcept |

Returns a [Range](classjuce_1_1Range.html "A general-purpose range object, that simply represents any linear range with a start and end point.") indicating the lowest and highest sample values in a given section.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the channel to read from |
    | startSample | the start sample within the channel |
    | numSamples | the number of samples to check |

Referenced by [juce::AudioBuffer< float >::getMagnitude()](#a17fbbd33f2933e03ef43400e65adb68a).

## [◆](#a17fbbd33f2933e03ef43400e65adb68a)getMagnitude() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getMagnitude | ( | int | *channel*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) const | | inlinenoexcept |

Finds the highest absolute sample value within a region of a channel.

## [◆](#a7a868cc4d72de67b1326e59a61f2e41f)getMagnitude() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getMagnitude | ( | int | *startSample*, | |  |  | int | *numSamples* ) const | | inlinenoexcept |

Finds the highest absolute sample value within a region on all channels.

## [◆](#a428c8315cb6e58687d9c611dc25eb9f1)getRMSLevel()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::getRMSLevel | ( | int | *channel*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) const | | inlinenoexcept |

Returns the root mean squared level for a region of a channel.

## [◆](#a7c33b8bb07cc63edf4371e250cf2befa)reverse() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::reverse | ( | int | *channel*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) const | | inlinenoexcept |

Reverses a part of a channel.

## [◆](#a740be8d22d29f4705fcd97a132c6d3d6)reverse() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void [juce::AudioBuffer](classjuce_1_1AudioBuffer.html)< Type >::reverse | ( | int | *startSample*, | |  |  | int | *numSamples* ) const | | inlinenoexcept |

Reverses a part of the buffer.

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