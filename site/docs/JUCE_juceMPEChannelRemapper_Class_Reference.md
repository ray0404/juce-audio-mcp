- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPEChannelRemapper](classjuce_1_1MPEChannelRemapper.html)

[Public Member Functions](#pub-methods) |
[Static Public Attributes](#pub-static-attribs) |
[List of all members](classjuce_1_1MPEChannelRemapper-members.html)

juce::MPEChannelRemapper Class Reference

## Detailed Description

This class handles the logic for remapping MIDI note messages from multiple MPE sources onto a specified MPE zone.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPEUtils.h](juce__MPEUtils_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPEChannelRemapper](#ab262389485f5206c905ede6eb2ffd281) (MPEZoneLayout::Zone zoneToRemap) |
|  | Constructor. |
| void | [remapMidiChannelIfNeeded](#a16f40a8dbcd081a3216b1ab1042416cd) ([MidiMessage](classjuce_1_1MidiMessage.html) &message, [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) mpeSourceID) noexcept |
|  | Remaps the MIDI channel of the specified MIDI message (if necessary). |
| void | [reset](#a0ad6f323656ef8a183ae2f3eaefd3132) () noexcept |
|  | Resets all the source & channel combinations. |
| void | [clearChannel](#a90621dd58f6fcb8ab1e6e989e33f7e10) (int channel) noexcept |
|  | Clears a specified channel of this MPE zone. |
| void | [clearSource](#a9112d639909375c598ca628d8a5f9809) ([uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) mpeSourceID) |
|  | Clears all channels in use by a specified source. |

|  |  |
| --- | --- |
| Static Public Attributes | |
| static const [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) | [notMPE](#a71b996ec0c56f02294550c9d4d6fd9a8) = 0 |
|  | Used to indicate that a particular source & channel combination is not currently using MPE. |

## Constructors and Destructors

## [◆](#ab262389485f5206c905ede6eb2ffd281)MPEChannelRemapper()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MPEChannelRemapper::MPEChannelRemapper | ( | MPEZoneLayout::Zone | *zoneToRemap* | ) |  |

Constructor.

## Member Functions

## [◆](#a16f40a8dbcd081a3216b1ab1042416cd)remapMidiChannelIfNeeded()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MPEChannelRemapper::remapMidiChannelIfNeeded | ( | [MidiMessage](classjuce_1_1MidiMessage.html) & | *message*, | |  |  | [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) | *mpeSourceID* ) | | noexcept |

Remaps the MIDI channel of the specified MIDI message (if necessary).

Note that the [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message.") object passed in will have it's channel changed if it needs to be remapped.

Parameters
:   |  |  |
    | --- | --- |
    | message | the message to be remapped |
    | mpeSourceID | the ID of the MPE source of the message. This is up to the user to define and keep constant |

## [◆](#a0ad6f323656ef8a183ae2f3eaefd3132)reset()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MPEChannelRemapper::reset | ( |  | ) |  | | noexcept |

Resets all the source & channel combinations.

## [◆](#a90621dd58f6fcb8ab1e6e989e33f7e10)clearChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPEChannelRemapper::clearChannel | ( | int | *channel* | ) |  | | noexcept |

Clears a specified channel of this MPE zone.

References [clearChannel()](#a90621dd58f6fcb8ab1e6e989e33f7e10).

Referenced by [clearChannel()](#a90621dd58f6fcb8ab1e6e989e33f7e10).

## [◆](#a9112d639909375c598ca628d8a5f9809)clearSource()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEChannelRemapper::clearSource | ( | [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) | *mpeSourceID* | ) |  |

Clears all channels in use by a specified source.

References [clearSource()](#a9112d639909375c598ca628d8a5f9809).

Referenced by [clearSource()](#a9112d639909375c598ca628d8a5f9809).

## Member Data Documentation

## [◆](#a71b996ec0c56f02294550c9d4d6fd9a8)notMPE

|  |  |  |
| --- | --- | --- |
| |  | | --- | | const [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) juce::MPEChannelRemapper::notMPE = 0 | | static |

Used to indicate that a particular source & channel combination is not currently using MPE.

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