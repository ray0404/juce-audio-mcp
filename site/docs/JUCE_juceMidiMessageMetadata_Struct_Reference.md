- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html)

[Public Member Functions](#pub-methods) |
[Public Attributes](#pub-attribs) |
[List of all members](structjuce_1_1MidiMessageMetadata-members.html)

juce::MidiMessageMetadata Struct Reference

## Detailed Description

A view of MIDI message data stored in a contiguous buffer.

Instances of this class do *not* own the midi data bytes that they point to. Instead, they expect the midi data to live in a separate buffer that outlives the [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html "A view of MIDI message data stored in a contiguous buffer.") instance.

---

The documentation for this struct was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiBuffer.h](juce__MidiBuffer_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiMessageMetadata](#adc6411685031ba40da88d36ff92309e5) () noexcept=default |
|  | [MidiMessageMetadata](#a4dc5a19828ed099efd37f93390ac530c) (const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \*dataIn, int numBytesIn, int positionIn) noexcept |
| [MidiMessage](classjuce_1_1MidiMessage.html) | [getMessage](#af833808afd311bfb0419c9a2c78b02a8) () const |
|  | Constructs a new [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message.") instance from the data that this object is viewing. |
| [Span](classjuce_1_1Span.html)< const std::byte > | [asSpan](#af848c53f61c6fdd82df89b2a3fd13cb0) () const & |
| [Span](classjuce_1_1Span.html)< const std::byte > | [asSpan](#a8fd1eb1aff12d003f902704d4ec1dbf5) () const &&=delete |

|  |  |
| --- | --- |
| Public Attributes | |
| const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* | [data](#a0528c27fc642d5831356f914181ddbaa) = nullptr |
|  | Pointer to the first byte of a MIDI message. |
| int | [numBytes](#ae886ff701c0ca876acc7a247417f78c7) = 0 |
|  | The number of bytes in the MIDI message. |
| int | [samplePosition](#ac850ecb82644c63c735ffbf70e7b4fc4) = 0 |
|  | The MIDI message's timestamp. |

## Constructors and Destructors

## [◆](#adc6411685031ba40da88d36ff92309e5)MidiMessageMetadata() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MidiMessageMetadata::MidiMessageMetadata | ( |  | ) |  | | defaultnoexcept |

Referenced by [MidiMessageMetadata()](#a4dc5a19828ed099efd37f93390ac530c).

## [◆](#a4dc5a19828ed099efd37f93390ac530c)MidiMessageMetadata() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::MidiMessageMetadata::MidiMessageMetadata | ( | const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* | *dataIn*, | |  |  | int | *numBytesIn*, | |  |  | int | *positionIn* ) | | inlinenoexcept |

References [data](#a0528c27fc642d5831356f914181ddbaa), [MidiMessageMetadata()](#adc6411685031ba40da88d36ff92309e5), [numBytes](#ae886ff701c0ca876acc7a247417f78c7), and [samplePosition](#ac850ecb82644c63c735ffbf70e7b4fc4).

## Member Functions

## [◆](#af833808afd311bfb0419c9a2c78b02a8)getMessage()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiMessage](classjuce_1_1MidiMessage.html) juce::MidiMessageMetadata::getMessage | ( |  | ) | const | | inline |

Constructs a new [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message.") instance from the data that this object is viewing.

Note that [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message.") owns its data storage, whereas [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html "A view of MIDI message data stored in a contiguous buffer.") does not.

References [data](#a0528c27fc642d5831356f914181ddbaa), [numBytes](#ae886ff701c0ca876acc7a247417f78c7), and [samplePosition](#ac850ecb82644c63c735ffbf70e7b4fc4).

## [◆](#af848c53f61c6fdd82df89b2a3fd13cb0)asSpan() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [Span](classjuce_1_1Span.html)< const std::byte > juce::MidiMessageMetadata::asSpan | ( |  | ) | const & | | inline |

References [data](#a0528c27fc642d5831356f914181ddbaa), and [numBytes](#ae886ff701c0ca876acc7a247417f78c7).

## [◆](#a8fd1eb1aff12d003f902704d4ec1dbf5)asSpan() [2/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [Span](classjuce_1_1Span.html)< const std::byte > juce::MidiMessageMetadata::asSpan | ( |  | ) | const && | | delete |

## Member Data Documentation

## [◆](#a0528c27fc642d5831356f914181ddbaa)data

|  |
| --- |
| const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789)\* juce::MidiMessageMetadata::data = nullptr |

Pointer to the first byte of a MIDI message.

Referenced by [asSpan()](#af848c53f61c6fdd82df89b2a3fd13cb0), [getMessage()](#af833808afd311bfb0419c9a2c78b02a8), and [MidiMessageMetadata()](#a4dc5a19828ed099efd37f93390ac530c).

## [◆](#ae886ff701c0ca876acc7a247417f78c7)numBytes

|  |
| --- |
| int juce::MidiMessageMetadata::numBytes = 0 |

The number of bytes in the MIDI message.

Referenced by [asSpan()](#af848c53f61c6fdd82df89b2a3fd13cb0), [getMessage()](#af833808afd311bfb0419c9a2c78b02a8), and [MidiMessageMetadata()](#a4dc5a19828ed099efd37f93390ac530c).

## [◆](#ac850ecb82644c63c735ffbf70e7b4fc4)samplePosition

|  |
| --- |
| int juce::MidiMessageMetadata::samplePosition = 0 |

The MIDI message's timestamp.

Referenced by [getMessage()](#af833808afd311bfb0419c9a2c78b02a8), and [MidiMessageMetadata()](#a4dc5a19828ed099efd37f93390ac530c).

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