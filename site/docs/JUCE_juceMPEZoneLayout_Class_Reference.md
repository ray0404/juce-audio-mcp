- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html)

[Classes](#nested-classes) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MPEZoneLayout-members.html)

juce::MPEZoneLayout Class Reference

## Detailed Description

This class represents the current MPE zone layout of a device capable of handling MPE.

An MPE device can have up to two zones: a lower zone with master channel 1 and allocated MIDI channels increasing from channel 2, and an upper zone with master channel 16 and allocated MIDI channels decreasing from channel 15. MPE mode is enabled on a device when one of these zones is active and disabled when both are inactive.

Use the [MPEMessages](classjuce_1_1MPEMessages.html "This helper class contains the necessary helper functions to generate MIDI messages that are exclusiv...") helper class to convert the zone layout represented by this object to MIDI message sequences that you can send to an Expressive MIDI device to set its zone layout, add zones etc.

See also
:   [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPEZoneLayout.h](juce__MPEZoneLayout_8h.html)

|  |  |
| --- | --- |
| Classes | |
| class | [Listener](classjuce_1_1MPEZoneLayout_1_1Listener.html) |
|  | [Listener](classjuce_1_1MPEZoneLayout_1_1Listener.html "Listener class.") class. [More...](classjuce_1_1MPEZoneLayout_1_1Listener.html#details) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) ()=default |
|  | Creates a layout with inactive upper and lower zones. |
|  | [MPEZoneLayout](#aa28dcad309818604c4a35374a4536d1b) ([MPEZone](structjuce_1_1MPEZone.html) lower, [MPEZone](structjuce_1_1MPEZone.html) upper) |
|  | Creates a layout with the given upper and lower zones. |
|  | [MPEZoneLayout](#a5b7d924b8c79a40b57f85999f69f5378) ([MPEZone](structjuce_1_1MPEZone.html) singleZone) |
|  | Creates a layout with a single upper or lower zone, leaving the other zone uninitialised. |
|  | [MPEZoneLayout](#aa81089f58b5c458870616c7714e578aa) (const MPEZoneLayout &other) |
| [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) & | [operator=](#ac4b05427c26bad3d2de5e9a1df009798) (const [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) &other) |
| bool | [operator==](#abb263be04818fc13c1cbf73143d0dbcd) (const [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) &other) const |
| bool | [operator!=](#a6cc722c016c4c1a225f9be75ba7e3d43) (const [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) &other) const |
| [MPEZone](structjuce_1_1MPEZone.html) | [getLowerZone](#af68adf322daa1405120cfd2f4111f579) () const noexcept |
|  | Returns a struct representing the lower MPE zone. |
| [MPEZone](structjuce_1_1MPEZone.html) | [getUpperZone](#a1472fbe6251b4401ffed624e36f61c0a) () const noexcept |
|  | Returns a struct representing the upper MPE zone. |
| void | [setLowerZone](#adeb1d3db502be5ac93cbb3418a37b645) (int numMemberChannels=0, int perNotePitchbendRange=48, int masterPitchbendRange=2) noexcept |
|  | Sets the lower zone of this layout. |
| void | [setUpperZone](#a65b6f660aa2a02ef98e3501b916a3b5f) (int numMemberChannels=0, int perNotePitchbendRange=48, int masterPitchbendRange=2) noexcept |
|  | Sets the upper zone of this layout. |
| void | [clearAllZones](#a33d1367d98f08e06a67208cd587490f3) () |
|  | Clears the lower and upper zones of this layout, making them both inactive and disabling MPE mode. |
| bool | [isActive](#ac0fa963d567f94bf36bb0762deae4ba3) () const |
|  | Returns true if either of the zones are active. |
| void | [processNextMidiEvent](#ae8b76eed8c810701712cba8cbc384507) (const [MidiMessage](classjuce_1_1MidiMessage.html) &message) |
|  | Pass incoming MIDI messages to an object of this class if you want the zone layout to properly react to MPE RPN messages like an MPE device. |
| void | [processNextMidiBuffer](#a180f9776500e246491460944083761a9) (const [MidiBuffer](classjuce_1_1MidiBuffer.html) &buffer) |
|  | Pass incoming MIDI buffers to an object of this class if you want the zone layout to properly react to MPE RPN messages like an MPE device. |
| void | [addListener](#ab8c52e4b3edfa211ce9f4f9e2fa34ede) ([Listener](classjuce_1_1MPEZoneLayout_1_1Listener.html) \*const listenerToAdd) noexcept |
|  | Adds a listener. |
| void | [removeListener](#aa2c2704d0af1eff307b49581b6d8dc40) ([Listener](classjuce_1_1MPEZoneLayout_1_1Listener.html) \*const listenerToRemove) noexcept |
|  | Removes a listener. |

## Constructors and Destructors

## [◆](#a2efbfa02cf729505df0964af2f00a865)MPEZoneLayout() [1/4]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MPEZoneLayout::MPEZoneLayout | ( |  | ) |  | | default |

Creates a layout with inactive upper and lower zones.

Referenced by [MPEZoneLayout()](#aa81089f58b5c458870616c7714e578aa), [operator!=()](#a6cc722c016c4c1a225f9be75ba7e3d43), [operator=()](#ac4b05427c26bad3d2de5e9a1df009798), [operator==()](#abb263be04818fc13c1cbf73143d0dbcd), and [juce::MPEZoneLayout::Listener::zoneLayoutChanged()](classjuce_1_1MPEZoneLayout_1_1Listener.html#a34bdf3ce7b2f629da5a06c5d719026eb).

## [◆](#aa28dcad309818604c4a35374a4536d1b)MPEZoneLayout() [2/4]

|  |  |  |  |
| --- | --- | --- | --- |
| juce::MPEZoneLayout::MPEZoneLayout | ( | [MPEZone](structjuce_1_1MPEZone.html) | *lower*, |
|  |  | [MPEZone](structjuce_1_1MPEZone.html) | *upper* ) |

Creates a layout with the given upper and lower zones.

## [◆](#a5b7d924b8c79a40b57f85999f69f5378)MPEZoneLayout() [3/4]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MPEZoneLayout::MPEZoneLayout | ( | [MPEZone](structjuce_1_1MPEZone.html) | *singleZone* | ) |  |

Creates a layout with a single upper or lower zone, leaving the other zone uninitialised.

## [◆](#aa81089f58b5c458870616c7714e578aa)MPEZoneLayout() [4/4]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MPEZoneLayout::MPEZoneLayout | ( | const MPEZoneLayout & | *other* | ) |  |

References [MPEZoneLayout()](#a2efbfa02cf729505df0964af2f00a865).

## Member Functions

## [◆](#ac4b05427c26bad3d2de5e9a1df009798)operator=()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) & juce::MPEZoneLayout::operator= | ( | const [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) & | *other* | ) |  |

References [MPEZoneLayout()](#a2efbfa02cf729505df0964af2f00a865).

## [◆](#abb263be04818fc13c1cbf73143d0dbcd)operator==()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEZoneLayout::operator== | ( | const [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) & | *other* | ) | const | | inline |

References [MPEZoneLayout()](#a2efbfa02cf729505df0964af2f00a865).

## [◆](#a6cc722c016c4c1a225f9be75ba7e3d43)operator!=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEZoneLayout::operator!= | ( | const [MPEZoneLayout](#a2efbfa02cf729505df0964af2f00a865) & | *other* | ) | const | | inline |

References [MPEZoneLayout()](#a2efbfa02cf729505df0964af2f00a865).

## [◆](#af68adf322daa1405120cfd2f4111f579)getLowerZone()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MPEZone](structjuce_1_1MPEZone.html) juce::MPEZoneLayout::getLowerZone | ( |  | ) | const | | inlinenoexcept |

Returns a struct representing the lower MPE zone.

## [◆](#a1472fbe6251b4401ffed624e36f61c0a)getUpperZone()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MPEZone](structjuce_1_1MPEZone.html) juce::MPEZoneLayout::getUpperZone | ( |  | ) | const | | inlinenoexcept |

Returns a struct representing the upper MPE zone.

## [◆](#adeb1d3db502be5ac93cbb3418a37b645)setLowerZone()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MPEZoneLayout::setLowerZone | ( | int | *numMemberChannels* = 0, | |  |  | int | *perNotePitchbendRange* = 48, | |  |  | int | *masterPitchbendRange* = 2 ) | | noexcept |

Sets the lower zone of this layout.

## [◆](#a65b6f660aa2a02ef98e3501b916a3b5f)setUpperZone()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MPEZoneLayout::setUpperZone | ( | int | *numMemberChannels* = 0, | |  |  | int | *perNotePitchbendRange* = 48, | |  |  | int | *masterPitchbendRange* = 2 ) | | noexcept |

Sets the upper zone of this layout.

References [setUpperZone()](#a65b6f660aa2a02ef98e3501b916a3b5f).

Referenced by [setUpperZone()](#a65b6f660aa2a02ef98e3501b916a3b5f).

## [◆](#a33d1367d98f08e06a67208cd587490f3)clearAllZones()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MPEZoneLayout::clearAllZones | ( |  | ) |  |

Clears the lower and upper zones of this layout, making them both inactive and disabling MPE mode.

References [clearAllZones()](#a33d1367d98f08e06a67208cd587490f3).

Referenced by [clearAllZones()](#a33d1367d98f08e06a67208cd587490f3).

## [◆](#ac0fa963d567f94bf36bb0762deae4ba3)isActive()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPEZoneLayout::isActive | ( |  | ) | const | | inline |

Returns true if either of the zones are active.

References [isActive()](#ac0fa963d567f94bf36bb0762deae4ba3).

Referenced by [isActive()](#ac0fa963d567f94bf36bb0762deae4ba3).

## [◆](#ae8b76eed8c810701712cba8cbc384507)processNextMidiEvent()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEZoneLayout::processNextMidiEvent | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & | *message* | ) |  |

Pass incoming MIDI messages to an object of this class if you want the zone layout to properly react to MPE RPN messages like an MPE device.

MPEMessages::rpnNumber will add or remove zones; RPN 0 will set the per-note or master pitchbend ranges.

Any other MIDI messages will be ignored by this class.

See also
:   [MPEMessages](classjuce_1_1MPEMessages.html "This helper class contains the necessary helper functions to generate MIDI messages that are exclusiv...")

## [◆](#a180f9776500e246491460944083761a9)processNextMidiBuffer()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEZoneLayout::processNextMidiBuffer | ( | const [MidiBuffer](classjuce_1_1MidiBuffer.html) & | *buffer* | ) |  |

Pass incoming MIDI buffers to an object of this class if you want the zone layout to properly react to MPE RPN messages like an MPE device.

MPEMessages::rpnNumber will add or remove zones; RPN 0 will set the per-note or master pitchbend ranges.

Any other MIDI messages will be ignored by this class.

See also
:   [MPEMessages](classjuce_1_1MPEMessages.html "This helper class contains the necessary helper functions to generate MIDI messages that are exclusiv...")

## [◆](#ab8c52e4b3edfa211ce9f4f9e2fa34ede)addListener()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPEZoneLayout::addListener | ( | [Listener](classjuce_1_1MPEZoneLayout_1_1Listener.html) \*const | *listenerToAdd* | ) |  | | noexcept |

Adds a listener.

## [◆](#aa2c2704d0af1eff307b49581b6d8dc40)removeListener()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPEZoneLayout::removeListener | ( | [Listener](classjuce_1_1MPEZoneLayout_1_1Listener.html) \*const | *listenerToRemove* | ) |  | | noexcept |

Removes a listener.

References [juce::MPEZone::lower](structjuce_1_1MPEZone.html#ab306f10e66f263c9c7974a82a1e5664da81e073b428b50247daba38531dcf412a).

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