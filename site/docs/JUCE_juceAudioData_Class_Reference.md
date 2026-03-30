- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AudioData](classjuce_1_1AudioData.html)

[Classes](#nested-classes) |
[Public Types](#pub-types) |
[Static Public Member Functions](#pub-static-methods) |
[List of all members](classjuce_1_1AudioData-members.html)

juce::AudioData Class Reference

## Detailed Description

This class a container which holds all the classes pertaining to the [AudioData::Pointer](classjuce_1_1AudioData_1_1Pointer.html "Used as a template parameter for AudioData::Pointer.") audio sample format class.

See also
:   [AudioData::Pointer](classjuce_1_1AudioData_1_1Pointer.html "Used as a template parameter for AudioData::Pointer.").

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/buffers/[juce\_AudioDataConverters.h](juce__AudioDataConverters_8h.html)

|  |  |
| --- | --- |
| Classes | |
| class | [Pointer](classjuce_1_1AudioData_1_1Pointer.html) |
|  | Used as a template parameter for [AudioData::Pointer](classjuce_1_1AudioData_1_1Pointer.html "Used as a template parameter for AudioData::Pointer."). [More...](classjuce_1_1AudioData_1_1Pointer.html#details) |
| class | [Converter](classjuce_1_1AudioData_1_1Converter.html) |
|  | A base class for objects that are used to convert between two different sample formats. [More...](classjuce_1_1AudioData_1_1Converter.html#details) |
| class | [ConverterInstance](classjuce_1_1AudioData_1_1ConverterInstance.html) |
|  | A class that converts between two templated [AudioData::Pointer](classjuce_1_1AudioData_1_1Pointer.html "Used as a template parameter for AudioData::Pointer.") types, and which implements the [AudioData::Converter](classjuce_1_1AudioData_1_1Converter.html "A base class for objects that are used to convert between two different sample formats.") interface. [More...](classjuce_1_1AudioData_1_1ConverterInstance.html#details) |
| struct | [Format](structjuce_1_1AudioData_1_1Format.html) |
|  | A struct that contains a SampleFormat and [Endianness](structjuce_1_1AudioData_1_1Format.html#a3e70a2befc5941d9885da0b618a22286) to be used with the source and destination types when calling the [interleaveSamples()](#a01434bcfbc7b46ec03cfce76e0ba6bec "A helper function for converting a sequence of samples from a non-interleaved source to an interleave...") and [deinterleaveSamples()](#afe0a969780d505c74ee1b81b29f32b31 "A helper function for converting a sequence of samples from an interleaved source to a non-interleave...") helpers. [More...](structjuce_1_1AudioData_1_1Format.html#details) |

|  |  |
| --- | --- |
| Public Types | |
| template<typename... Format> | |
| using | [InterleavedSource](#a04a31af83ab8dd1bed7563301f164a83) = ChannelData<true, true, Format...> |
|  | A sequence of interleaved samples used as the source for the [deinterleaveSamples()](#afe0a969780d505c74ee1b81b29f32b31 "A helper function for converting a sequence of samples from an interleaved source to a non-interleave...") method. |
| template<typename... Format> | |
| using | [InterleavedDest](#a6248e5fc798e4f18e369ef9e3b19a172) = ChannelData<true, false, Format...> |
|  | A sequence of interleaved samples used as the destination for the [interleaveSamples()](#a01434bcfbc7b46ec03cfce76e0ba6bec "A helper function for converting a sequence of samples from a non-interleaved source to an interleave...") method. |
| template<typename... Format> | |
| using | [NonInterleavedSource](#add08cf8d9173e152278560ad3f1f326a) = ChannelData<false, true, Format...> |
|  | A sequence of non-interleaved samples used as the source for the [interleaveSamples()](#a01434bcfbc7b46ec03cfce76e0ba6bec "A helper function for converting a sequence of samples from a non-interleaved source to an interleave...") method. |
| template<typename... Format> | |
| using | [NonInterleavedDest](#ae310ca1dd9b9256c741d2308b00b5340) = ChannelData<false, false, Format...> |
|  | A sequence of non-interleaved samples used as the destination for the [deinterleaveSamples()](#afe0a969780d505c74ee1b81b29f32b31 "A helper function for converting a sequence of samples from an interleaved source to a non-interleave...") method. |

|  |  |
| --- | --- |
| Static Public Member Functions | |
| template<typename... SourceFormat, typename... DestFormat> | |
| static void | [interleaveSamples](#a01434bcfbc7b46ec03cfce76e0ba6bec) ([NonInterleavedSource](#add08cf8d9173e152278560ad3f1f326a)< SourceFormat... > source, [InterleavedDest](#a6248e5fc798e4f18e369ef9e3b19a172)< DestFormat... > dest, int numSamples) |
|  | A helper function for converting a sequence of samples from a non-interleaved source to an interleaved destination. |
| template<typename... SourceFormat, typename... DestFormat> | |
| static void | [deinterleaveSamples](#afe0a969780d505c74ee1b81b29f32b31) ([InterleavedSource](#a04a31af83ab8dd1bed7563301f164a83)< SourceFormat... > source, [NonInterleavedDest](#ae310ca1dd9b9256c741d2308b00b5340)< DestFormat... > dest, int numSamples) |
|  | A helper function for converting a sequence of samples from an interleaved source to a non-interleaved destination. |

## Member Typedef Documentation

## [◆](#a04a31af83ab8dd1bed7563301f164a83)InterleavedSource

template<typename... Format>

|  |
| --- |
| using [juce::AudioData::InterleavedSource](#a04a31af83ab8dd1bed7563301f164a83) = ChannelData<true, true, Format...> |

A sequence of interleaved samples used as the source for the [deinterleaveSamples()](#afe0a969780d505c74ee1b81b29f32b31 "A helper function for converting a sequence of samples from an interleaved source to a non-interleave...") method.

## [◆](#a6248e5fc798e4f18e369ef9e3b19a172)InterleavedDest

template<typename... Format>

|  |
| --- |
| using [juce::AudioData::InterleavedDest](#a6248e5fc798e4f18e369ef9e3b19a172) = ChannelData<true, false, Format...> |

A sequence of interleaved samples used as the destination for the [interleaveSamples()](#a01434bcfbc7b46ec03cfce76e0ba6bec "A helper function for converting a sequence of samples from a non-interleaved source to an interleave...") method.

## [◆](#add08cf8d9173e152278560ad3f1f326a)NonInterleavedSource

template<typename... Format>

|  |
| --- |
| using [juce::AudioData::NonInterleavedSource](#add08cf8d9173e152278560ad3f1f326a) = ChannelData<false, true, Format...> |

A sequence of non-interleaved samples used as the source for the [interleaveSamples()](#a01434bcfbc7b46ec03cfce76e0ba6bec "A helper function for converting a sequence of samples from a non-interleaved source to an interleave...") method.

## [◆](#ae310ca1dd9b9256c741d2308b00b5340)NonInterleavedDest

template<typename... Format>

|  |
| --- |
| using [juce::AudioData::NonInterleavedDest](#ae310ca1dd9b9256c741d2308b00b5340) = ChannelData<false, false, Format...> |

A sequence of non-interleaved samples used as the destination for the [deinterleaveSamples()](#afe0a969780d505c74ee1b81b29f32b31 "A helper function for converting a sequence of samples from an interleaved source to a non-interleave...") method.

## Member Functions

## [◆](#a01434bcfbc7b46ec03cfce76e0ba6bec)interleaveSamples()

template<typename... SourceFormat, typename... DestFormat>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::AudioData::interleaveSamples | ( | [NonInterleavedSource](#add08cf8d9173e152278560ad3f1f326a)< SourceFormat... > | *source*, | |  |  | [InterleavedDest](#a6248e5fc798e4f18e369ef9e3b19a172)< DestFormat... > | *dest*, | |  |  | int | *numSamples* ) | | inlinestatic |

A helper function for converting a sequence of samples from a non-interleaved source to an interleaved destination.

When calling this method you need to specify the source and destination data format and endianness from the [AudioData](classjuce_1_1AudioData.html "This class a container which holds all the classes pertaining to the AudioData::Pointer audio sample ...") SampleFormat and Endianness types and provide the data and number of channels for each. For example, to convert a floating-point stream of big endian samples to an interleaved, native endian stream of 16-bit integer samples you would do the following:

using SourceFormat = [AudioData::Format<AudioData::Float32, AudioData::BigEndian>](structjuce_1_1AudioData_1_1Format.html);

using DestFormat = [AudioData::Format<AudioData::Int16, AudioData::NativeEndian>](structjuce_1_1AudioData_1_1Format.html);

[AudioData::interleaveSamples](#a01434bcfbc7b46ec03cfce76e0ba6bec) ([AudioData::NonInterleavedSource<SourceFormat>](#add08cf8d9173e152278560ad3f1f326a) { sourceData, numSourceChannels },

[AudioData::InterleavedDest<DestFormat>](#a6248e5fc798e4f18e369ef9e3b19a172) { destData, numDestChannels },

numSamples);

[juce::AudioData::interleaveSamples](#a01434bcfbc7b46ec03cfce76e0ba6bec)

static void interleaveSamples(NonInterleavedSource< SourceFormat... > source, InterleavedDest< DestFormat... > dest, int numSamples)

A helper function for converting a sequence of samples from a non-interleaved source to an interleave...

**Definition** juce\_AudioDataConverters.h:736

[juce::AudioData::InterleavedDest](#a6248e5fc798e4f18e369ef9e3b19a172)

ChannelData< true, false, Format... > InterleavedDest

A sequence of interleaved samples used as the destination for the interleaveSamples() method.

**Definition** juce\_AudioDataConverters.h:712

[juce::AudioData::NonInterleavedSource](#add08cf8d9173e152278560ad3f1f326a)

ChannelData< false, true, Format... > NonInterleavedSource

A sequence of non-interleaved samples used as the source for the interleaveSamples() method.

**Definition** juce\_AudioDataConverters.h:714

[juce::AudioData::Format](structjuce_1_1AudioData_1_1Format.html)

A struct that contains a SampleFormat and Endianness to be used with the source and destination types...

**Definition** juce\_AudioDataConverters.h:667

References [juce::addBytesToPointer()](namespacejuce.html#aa6e677228da99a27ee130c13ff5ff533).

## [◆](#afe0a969780d505c74ee1b81b29f32b31)deinterleaveSamples()

template<typename... SourceFormat, typename... DestFormat>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::AudioData::deinterleaveSamples | ( | [InterleavedSource](#a04a31af83ab8dd1bed7563301f164a83)< SourceFormat... > | *source*, | |  |  | [NonInterleavedDest](#ae310ca1dd9b9256c741d2308b00b5340)< DestFormat... > | *dest*, | |  |  | int | *numSamples* ) | | inlinestatic |

A helper function for converting a sequence of samples from an interleaved source to a non-interleaved destination.

When calling this method you need to specify the source and destination data format and endianness from the [AudioData](classjuce_1_1AudioData.html "This class a container which holds all the classes pertaining to the AudioData::Pointer audio sample ...") SampleFormat and Endianness types and provide the data and number of channels for each. For example, to convert a floating-point stream of big endian samples to an non-interleaved, native endian stream of 16-bit integer samples you would do the following:

using SourceFormat = [AudioData::Format<AudioData::Float32, AudioData::BigEndian>](structjuce_1_1AudioData_1_1Format.html);

using DestFormat = [AudioData::Format<AudioData::Int16, AudioData::NativeEndian>](structjuce_1_1AudioData_1_1Format.html);

[AudioData::deinterleaveSamples](#afe0a969780d505c74ee1b81b29f32b31) ([AudioData::InterleavedSource<SourceFormat>](#a04a31af83ab8dd1bed7563301f164a83) { sourceData, numSourceChannels },

[AudioData::NonInterleavedDest<DestFormat>](#ae310ca1dd9b9256c741d2308b00b5340) { destData, numDestChannels },

numSamples);

[juce::AudioData::InterleavedSource](#a04a31af83ab8dd1bed7563301f164a83)

ChannelData< true, true, Format... > InterleavedSource

A sequence of interleaved samples used as the source for the deinterleaveSamples() method.

**Definition** juce\_AudioDataConverters.h:710

[juce::AudioData::NonInterleavedDest](#ae310ca1dd9b9256c741d2308b00b5340)

ChannelData< false, false, Format... > NonInterleavedDest

A sequence of non-interleaved samples used as the destination for the deinterleaveSamples() method.

**Definition** juce\_AudioDataConverters.h:716

[juce::AudioData::deinterleaveSamples](#afe0a969780d505c74ee1b81b29f32b31)

static void deinterleaveSamples(InterleavedSource< SourceFormat... > source, NonInterleavedDest< DestFormat... > dest, int numSamples)

A helper function for converting a sequence of samples from an interleaved source to a non-interleave...

**Definition** juce\_AudioDataConverters.h:780

References [juce::addBytesToPointer()](namespacejuce.html#aa6e677228da99a27ee130c13ff5ff533).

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