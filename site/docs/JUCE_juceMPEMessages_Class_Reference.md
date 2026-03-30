- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPEMessages](classjuce_1_1MPEMessages.html)

[Static Public Member Functions](#pub-static-methods) |
[Static Public Attributes](#pub-static-attribs) |
[List of all members](classjuce_1_1MPEMessages-members.html)

juce::MPEMessages Class Reference

## Detailed Description

This helper class contains the necessary helper functions to generate MIDI messages that are exclusive to MPE, such as defining the upper and lower MPE zones and setting per-note and master pitchbend ranges.

You can then send them to your MPE device using [MidiOutput::sendBlockOfMessagesNow](classjuce_1_1MidiOutput.html#a4295c733af3236c4e5b812cb423b5271 "Sends out a sequence of MIDI messages immediately.").

All other MPE messages like per-note pitchbend, pressure, and third dimension, are ordinary MIDI messages that should be created using the [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message.") class instead. You just need to take care to send them to the appropriate per-note MIDI channel.

Note: If you are working with an [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html "This class represents the current MPE zone layout of a device capable of handling MPE.") object inside your app, you should not use the message sequences provided here. Instead, you should change the zone layout programmatically with the member functions provided in the [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html "This class represents the current MPE zone layout of a device capable of handling MPE.") class itself. You should also make sure that the Expressive MIDI zone layout of your C++ code and of the MPE device are kept in sync.

See also
:   [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message."), [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html "This class represents the current MPE zone layout of a device capable of handling MPE.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPEMessages.h](juce__MPEMessages_8h.html)

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [setLowerZone](#a91c387d11981642c62204c66c9b587ae) (int numMemberChannels=0, int perNotePitchbendRange=48, int masterPitchbendRange=2) |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the lower MPE zone. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [setUpperZone](#a76dd13c0f764cb379012cabb781454e8) (int numMemberChannels=0, int perNotePitchbendRange=48, int masterPitchbendRange=2) |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the upper MPE zone. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [setLowerZonePerNotePitchbendRange](#ad3476570315a83462edfee87a7ab7727) (int perNotePitchbendRange=48) |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the per-note pitchbend range of the lower MPE zone. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [setUpperZonePerNotePitchbendRange](#a328a5b5f590da06dd71fce5b092af69c) (int perNotePitchbendRange=48) |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the per-note pitchbend range of the upper MPE zone. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [setLowerZoneMasterPitchbendRange](#a76e52ffc019aeca33152cfb855a53ccd) (int masterPitchbendRange=2) |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the master pitchbend range of the lower MPE zone. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [setUpperZoneMasterPitchbendRange](#a48e04ed762141d3a9a3d3007ab45cd37) (int masterPitchbendRange=2) |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the master pitchbend range of the upper MPE zone. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [clearLowerZone](#a6d9e16f6609c12c3296fd2977f8c111e) () |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will clear the lower zone. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [clearUpperZone](#a13969db1184095345320e0e5203078cc) () |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will clear the upper zone. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [clearAllZones](#a6ec781e0ac5364edf4871e33baae4ab1) () |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will clear the lower and upper zones. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [setZoneLayout](#ab873759c9d09caa8436a120351aaa5a8) ([MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) layout) |
|  | Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will reset the whole MPE zone layout of the device to the layout passed in. |

|  |  |
| --- | --- |
| Static Public Attributes | |
| static const int | [zoneLayoutMessagesRpnNumber](#a4258a8eb5332f50b6fc4635435b96a76) = 6 |
|  | The RPN number used for MPE zone layout messages. |

## Member Functions

## [◆](#a91c387d11981642c62204c66c9b587ae)setLowerZone()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::setLowerZone | ( | int | *numMemberChannels* = 0, | |  |  | int | *perNotePitchbendRange* = 48, | |  |  | int | *masterPitchbendRange* = 2 ) | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the lower MPE zone.

## [◆](#a76dd13c0f764cb379012cabb781454e8)setUpperZone()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::setUpperZone | ( | int | *numMemberChannels* = 0, | |  |  | int | *perNotePitchbendRange* = 48, | |  |  | int | *masterPitchbendRange* = 2 ) | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the upper MPE zone.

## [◆](#ad3476570315a83462edfee87a7ab7727)setLowerZonePerNotePitchbendRange()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::setLowerZonePerNotePitchbendRange | ( | int | *perNotePitchbendRange* = 48 | ) |  | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the per-note pitchbend range of the lower MPE zone.

## [◆](#a328a5b5f590da06dd71fce5b092af69c)setUpperZonePerNotePitchbendRange()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::setUpperZonePerNotePitchbendRange | ( | int | *perNotePitchbendRange* = 48 | ) |  | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the per-note pitchbend range of the upper MPE zone.

## [◆](#a76e52ffc019aeca33152cfb855a53ccd)setLowerZoneMasterPitchbendRange()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::setLowerZoneMasterPitchbendRange | ( | int | *masterPitchbendRange* = 2 | ) |  | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the master pitchbend range of the lower MPE zone.

## [◆](#a48e04ed762141d3a9a3d3007ab45cd37)setUpperZoneMasterPitchbendRange()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::setUpperZoneMasterPitchbendRange | ( | int | *masterPitchbendRange* = 2 | ) |  | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will set the master pitchbend range of the upper MPE zone.

## [◆](#a6d9e16f6609c12c3296fd2977f8c111e)clearLowerZone()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::clearLowerZone | ( |  | ) |  | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will clear the lower zone.

## [◆](#a13969db1184095345320e0e5203078cc)clearUpperZone()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::clearUpperZone | ( |  | ) |  | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will clear the upper zone.

## [◆](#a6ec781e0ac5364edf4871e33baae4ab1)clearAllZones()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::clearAllZones | ( |  | ) |  | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will clear the lower and upper zones.

## [◆](#ab873759c9d09caa8436a120351aaa5a8)setZoneLayout()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MPEMessages::setZoneLayout | ( | [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) | *layout* | ) |  | | static |

Returns the sequence of MIDI messages that, if sent to an Expressive MIDI device, will reset the whole MPE zone layout of the device to the layout passed in.

This will first clear the current lower and upper zones, then then set the zones contained in the passed-in zone layout, and set their per-note and master pitchbend ranges to their current values.

## Member Data Documentation

## [◆](#a4258a8eb5332f50b6fc4635435b96a76)zoneLayoutMessagesRpnNumber

|  |  |  |
| --- | --- | --- |
| |  | | --- | | const int juce::MPEMessages::zoneLayoutMessagesRpnNumber = 6 | | static |

The RPN number used for MPE zone layout messages.

Pitchbend range messages (both per-note and master) are instead sent on RPN 0 as in standard MIDI 1.0.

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