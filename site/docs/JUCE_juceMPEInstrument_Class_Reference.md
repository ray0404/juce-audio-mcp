- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPEInstrument](classjuce_1_1MPEInstrument.html)

[Classes](#nested-classes) |
[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[Protected Attributes](#pro-attribs) |
[List of all members](classjuce_1_1MPEInstrument-members.html)

juce::MPEInstrument Class Reference

## Detailed Description

This class represents an instrument handling MPE.

It has an MPE zone layout and maintains a state of currently active (playing) notes and the values of their dimensions of expression.

You can trigger and modulate notes:

- by passing MIDI messages with the method processNextMidiEvent;
- by directly calling the methods noteOn, noteOff etc.

The class implements the channel and note management logic specified in MPE. If you pass it a message, it will know what notes on what channels (if any) should be affected by that message.

The class has a [Listener](classjuce_1_1MPEInstrument_1_1Listener.html "Derive from this class to be informed about any changes in the MPE notes played by this instrument,...") class that can be used to react to note and state changes and trigger some functionality for your application. For example, you can use this class to write an MPE visualiser.

If you want to write a real-time audio synth with MPE functionality, you should instead use the classes [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html "Derive from this class to create a basic audio generator capable of MPE."), which adds the ability to render audio and to manage voices.

See also
:   [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note."), [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html "This class represents the current MPE zone layout of a device capable of handling MPE."), [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPEInstrument.h](juce__MPEInstrument_8h.html)

|  |  |
| --- | --- |
| Classes | |
| class | [Listener](classjuce_1_1MPEInstrument_1_1Listener.html) |
|  | Derive from this class to be informed about any changes in the MPE notes played by this instrument, and any changes to its zone layout. [More...](classjuce_1_1MPEInstrument_1_1Listener.html#details) |

|  |  |
| --- | --- |
| Public Types | |
| enum | [TrackingMode](#a3e3e8997098ca246968b07d8d00420f5) { [lastNotePlayedOnChannel](#a3e3e8997098ca246968b07d8d00420f5a74a01f7d9a73ba8b6ce86da77cb95df3) , [lowestNoteOnChannel](#a3e3e8997098ca246968b07d8d00420f5a71e1b5c025ef3357bc630b37c012919c) , [highestNoteOnChannel](#a3e3e8997098ca246968b07d8d00420f5a35f1b39f1f9223fd1d78d4b51e3c5d05) , [allNotesOnChannel](#a3e3e8997098ca246968b07d8d00420f5ab7bc962564ebe7630d386d76a6e88a19) } |
|  | The MPE note tracking mode. [More...](#a3e3e8997098ca246968b07d8d00420f5) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPEInstrument](#a41a654610f46359202f9ecf3ee0cbbf8) () noexcept |
|  | Constructor. |
|  | [MPEInstrument](#ac74d278a7d9b08caf0e49f1360a4268d) ([MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) layout) |
|  | Constructs an MPE instrument with the specified zone layout. |
| virtual | [~MPEInstrument](#a55fe825ae299a60e77e1dd12aaf244c6) () |
|  | Destructor. |
| [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) | [getZoneLayout](#a20a3ddbcd02e882148d0685783403e0a) () const noexcept |
|  | Returns the current zone layout of the instrument. |
| void | [setZoneLayout](#a47a9a4d23d5cafc2b2dd8f724f71e1aa) ([MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) newLayout) |
|  | Re-sets the zone layout of the instrument to the one passed in. |
| bool | [isMemberChannel](#a29e805def0a7a9ecdfa15c7422f38069) (int midiChannel) const noexcept |
|  | Returns true if the given MIDI channel (1-16) is a note channel in any of the [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.")'s MPE zones; false otherwise. |
| bool | [isMasterChannel](#ae78e94cfc47614561a13f1b2c2bee615) (int midiChannel) const noexcept |
|  | Returns true if the given MIDI channel (1-16) is a master channel (channel 1 or 16). |
| bool | [isUsingChannel](#afb090a7862ab9106cd2af9bbdcec7e7c) (int midiChannel) const noexcept |
|  | Returns true if the given MIDI channel (1-16) is used by any of the [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.")'s MPE zones; false otherwise. |
| void | [setPressureTrackingMode](#a6ad16a8369ed8eca53461e9e23765744) ([TrackingMode](#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the pressure dimension. |
| void | [setPitchbendTrackingMode](#a0e0c3b873cb85921f2fb2bdfca484324) ([TrackingMode](#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the pitchbend dimension. |
| void | [setTimbreTrackingMode](#a8b79bbc536a58c997fa154b11a1f9542) ([TrackingMode](#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the timbre dimension. |
| virtual void | [processNextMidiEvent](#ac2eb7d961b3b02a9816dddd37a410f20) (const [MidiMessage](classjuce_1_1MidiMessage.html) &message) |
|  | [Process](classjuce_1_1Process.html "Represents the current executable's process.") a MIDI message and trigger the appropriate method calls (noteOn, noteOff etc.). |
| virtual void | [noteOn](#aa8f22dd5eb56b8e73a54ccc5f9445ccb) (int midiChannel, int midiNoteNumber, [MPEValue](classjuce_1_1MPEValue.html) midiNoteOnVelocity) |
|  | Request a note-on on the given channel, with the given initial note number and velocity. |
| virtual void | [noteOff](#a3a27633a6f0ea1c8b37f23f42ada8f93) (int midiChannel, int midiNoteNumber, [MPEValue](classjuce_1_1MPEValue.html) midiNoteOffVelocity) |
|  | Request a note-off. |
| virtual void | [pitchbend](#a7d854166cd35b184f423e9b657eb1b14) (int midiChannel, [MPEValue](classjuce_1_1MPEValue.html) pitchbend) |
|  | Request a pitchbend on the given channel with the given value (in units of MIDI pitchwheel position). |
| virtual void | [pressure](#a770d9e4d519c00ba514b7162b7991479) (int midiChannel, [MPEValue](classjuce_1_1MPEValue.html) value) |
|  | Request a pressure change on the given channel with the given value. |
| virtual void | [timbre](#a4709c47d868c0fb9a9ee6509d96cc935) (int midiChannel, [MPEValue](classjuce_1_1MPEValue.html) value) |
|  | Request a third dimension (timbre) change on the given channel with the given value. |
| virtual void | [polyAftertouch](#af3bc2e24470d81b3e1870a4e9deda8c1) (int midiChannel, int midiNoteNumber, [MPEValue](classjuce_1_1MPEValue.html) value) |
|  | Request a poly-aftertouch change for a given note number. |
| virtual void | [sustainPedal](#ae0bc35316ebe65fbf7f3b8859b1912c4) (int midiChannel, bool isDown) |
|  | Request a sustain pedal press or release. |
| virtual void | [sostenutoPedal](#a3b98972d7c2cf4a1cbd7785cb4d38c83) (int midiChannel, bool isDown) |
|  | Request a sostenuto pedal press or release. |
| void | [releaseAllNotes](#a95ab506abe3b9b92a12a7535f95ad971) () |
|  | Discard all currently playing notes. |
| int | [getNumPlayingNotes](#a910b1ada260f36de06618ed1706446cd) () const noexcept |
|  | Returns the number of MPE notes currently played by the instrument. |
| [MPENote](structjuce_1_1MPENote.html) | [getNote](#a3deb19417bb313caf924a44aa92ce74d) (int index) const noexcept |
|  | Returns the note at the given index. |
| [MPENote](structjuce_1_1MPENote.html) | [getNote](#a7d49eefb815b75fac10591902299a53a) (int midiChannel, int midiNoteNumber) const noexcept |
|  | Returns the note currently playing on the given midiChannel with the specified initial MIDI note number, if there is such a note. |
| [MPENote](structjuce_1_1MPENote.html) | [getNoteWithID](#a88d9d6b81ce37cee59b57fce51b571d4) ([uint16](namespacejuce.html#a271a58626ca6e9b8c4e0e6d70f4f197b) noteID) const noexcept |
|  | Returns the note with a given ID. |
| [MPENote](structjuce_1_1MPENote.html) | [getMostRecentNote](#a9d04b63f73241be3b9f224f744ff9735) (int midiChannel) const noexcept |
|  | Returns the most recent note that is playing on the given midiChannel (this will be the note which has received the most recent note-on without a corresponding note-off), if there is such a note. |
| [MPENote](structjuce_1_1MPENote.html) | [getMostRecentNoteOtherThan](#a18d1573a1ccf442660c1ff371deaa59f) ([MPENote](structjuce_1_1MPENote.html) otherThanThisNote) const noexcept |
|  | Returns the most recent note that is not the note passed in. |
| void | [addListener](#a84fd905fcf86d9bb146ce0141c23f622) ([Listener](classjuce_1_1MPEInstrument_1_1Listener.html) \*listenerToAdd) |
|  | Adds a listener. |
| void | [removeListener](#a8761fd91de095a4499e69cd17291e0af) ([Listener](classjuce_1_1MPEInstrument_1_1Listener.html) \*listenerToRemove) |
|  | Removes a listener. |
| void | [enableLegacyMode](#a3b7f0b7c1e5cb0a30209cbbfee435ec6) (int pitchbendRange=2, [Range](classjuce_1_1Range.html)< int > channelRange=[Range](classjuce_1_1Range.html)< int >(1, 17)) |
|  | Puts the instrument into legacy mode. |
| bool | [isLegacyModeEnabled](#a5fda1436baea1e5d1323b6e12abf2487) () const noexcept |
|  | Returns true if the instrument is in legacy mode, false otherwise. |
| [Range](classjuce_1_1Range.html)< int > | [getLegacyModeChannelRange](#aa8285876792109e92db3ce5c33a7a340) () const noexcept |
|  | Returns the range of MIDI channels (1-16) to be used for notes when in legacy mode. |
| void | [setLegacyModeChannelRange](#a104419ec91438303513c0f07d649700d) ([Range](classjuce_1_1Range.html)< int > channelRange) |
|  | Re-sets the range of MIDI channels (1-16) to be used for notes when in legacy mode. |
| int | [getLegacyModePitchbendRange](#ab3ec5ca1a310e245ca0ccaf418120f5f) () const noexcept |
|  | Returns the pitchbend range in semitones (0-96) to be used for notes when in legacy mode. |
| void | [setLegacyModePitchbendRange](#a4f24eeda81c8aebfa5f47db76fbe7323) (int pitchbendRange) |
|  | Re-sets the pitchbend range in semitones (0-96) to be used for notes when in legacy mode. |

|  |  |
| --- | --- |
| Protected Attributes | |
| [CriticalSection](classjuce_1_1CriticalSection.html) | [lock](#a40fa324a57681c41dfd8254937fe805f) |

## Member Enums

## [◆](#a3e3e8997098ca246968b07d8d00420f5)TrackingMode

|  |
| --- |
| enum [juce::MPEInstrument::TrackingMode](#a3e3e8997098ca246968b07d8d00420f5) |

The MPE note tracking mode.

In case there is more than one note playing simultaneously on the same MIDI channel, this determines which of these notes will be modulated by an incoming MPE message on that channel (pressure, pitchbend, or timbre).

The default is lastNotePlayedOnChannel.

| Enumerator | |
| --- | --- |
| lastNotePlayedOnChannel | The most recent note on the channel that is still played (key down and/or sustained). |
| lowestNoteOnChannel | The lowest note (by initialNote) on the channel with the note key still down. |
| highestNoteOnChannel | The highest note (by initialNote) on the channel with the note key still down. |
| allNotesOnChannel | All notes on the channel (key down and/or sustained). |

## Constructors and Destructors

## [◆](#a41a654610f46359202f9ecf3ee0cbbf8)MPEInstrument() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MPEInstrument::MPEInstrument | ( |  | ) |  | | noexcept |

Constructor.

This will construct an MPE instrument with inactive lower and upper zones.

In order to process incoming MIDI messages call setZoneLayout, use the [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html "This class represents the current MPE zone layout of a device capable of handling MPE.") constructor, define the layout via MIDI RPN messages, or set the instrument to legacy mode.

Referenced by [MPEInstrument()](#ac74d278a7d9b08caf0e49f1360a4268d), and [~MPEInstrument()](#a55fe825ae299a60e77e1dd12aaf244c6).

## [◆](#ac74d278a7d9b08caf0e49f1360a4268d)MPEInstrument() [2/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MPEInstrument::MPEInstrument | ( | [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) | *layout* | ) |  |

Constructs an MPE instrument with the specified zone layout.

References [MPEInstrument()](#a41a654610f46359202f9ecf3ee0cbbf8).

## [◆](#a55fe825ae299a60e77e1dd12aaf244c6)~MPEInstrument()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual juce::MPEInstrument::~MPEInstrument | ( |  | ) |  | | virtual |

Destructor.

References [MPEInstrument()](#a41a654610f46359202f9ecf3ee0cbbf8).

## Member Functions

## [◆](#a20a3ddbcd02e882148d0685783403e0a)getZoneLayout()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) juce::MPEInstrument::getZoneLayout | ( |  | ) | const | | noexcept |

Returns the current zone layout of the instrument.

This happens by value, to enforce thread-safety and class invariants.

Note: If the instrument is in legacy mode, the return value of this method is unspecified.

References [getZoneLayout()](#a20a3ddbcd02e882148d0685783403e0a).

Referenced by [getZoneLayout()](#a20a3ddbcd02e882148d0685783403e0a).

## [◆](#a47a9a4d23d5cafc2b2dd8f724f71e1aa)setZoneLayout()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEInstrument::setZoneLayout | ( | [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) | *newLayout* | ) |  |

Re-sets the zone layout of the instrument to the one passed in.

As a side effect, this will discard all currently playing notes, and call noteReleased for all of them.

This will also disable legacy mode in case it was enabled previously.

References [setZoneLayout()](#a47a9a4d23d5cafc2b2dd8f724f71e1aa).

Referenced by [setZoneLayout()](#a47a9a4d23d5cafc2b2dd8f724f71e1aa).

## [◆](#a29e805def0a7a9ecdfa15c7422f38069)isMemberChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEInstrument::isMemberChannel | ( | int | *midiChannel* | ) | const | | noexcept |

Returns true if the given MIDI channel (1-16) is a note channel in any of the [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.")'s MPE zones; false otherwise.

When in legacy mode, this will return true if the given channel is contained in the current legacy mode channel range; false otherwise.

References [isMemberChannel()](#a29e805def0a7a9ecdfa15c7422f38069).

Referenced by [isMemberChannel()](#a29e805def0a7a9ecdfa15c7422f38069).

## [◆](#ae78e94cfc47614561a13f1b2c2bee615)isMasterChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEInstrument::isMasterChannel | ( | int | *midiChannel* | ) | const | | noexcept |

Returns true if the given MIDI channel (1-16) is a master channel (channel 1 or 16).

In legacy mode, this will always return false.

References [isMasterChannel()](#ae78e94cfc47614561a13f1b2c2bee615).

Referenced by [isMasterChannel()](#ae78e94cfc47614561a13f1b2c2bee615).

## [◆](#afb090a7862ab9106cd2af9bbdcec7e7c)isUsingChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEInstrument::isUsingChannel | ( | int | *midiChannel* | ) | const | | noexcept |

Returns true if the given MIDI channel (1-16) is used by any of the [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.")'s MPE zones; false otherwise.

When in legacy mode, this will return true if the given channel is contained in the current legacy mode channel range; false otherwise.

References [isUsingChannel()](#afb090a7862ab9106cd2af9bbdcec7e7c).

Referenced by [isUsingChannel()](#afb090a7862ab9106cd2af9bbdcec7e7c).

## [◆](#a6ad16a8369ed8eca53461e9e23765744)setPressureTrackingMode()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEInstrument::setPressureTrackingMode | ( | [TrackingMode](#a3e3e8997098ca246968b07d8d00420f5) | *modeToUse* | ) |  |

Set the MPE tracking mode for the pressure dimension.

## [◆](#a0e0c3b873cb85921f2fb2bdfca484324)setPitchbendTrackingMode()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEInstrument::setPitchbendTrackingMode | ( | [TrackingMode](#a3e3e8997098ca246968b07d8d00420f5) | *modeToUse* | ) |  |

Set the MPE tracking mode for the pitchbend dimension.

## [◆](#a8b79bbc536a58c997fa154b11a1f9542)setTimbreTrackingMode()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEInstrument::setTimbreTrackingMode | ( | [TrackingMode](#a3e3e8997098ca246968b07d8d00420f5) | *modeToUse* | ) |  |

Set the MPE tracking mode for the timbre dimension.

## [◆](#ac2eb7d961b3b02a9816dddd37a410f20)processNextMidiEvent()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::MPEInstrument::processNextMidiEvent | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & | *message* | ) |  | | virtual |

[Process](classjuce_1_1Process.html "Represents the current executable's process.") a MIDI message and trigger the appropriate method calls (noteOn, noteOff etc.).

You can override this method if you need some special MIDI message treatment on top of the standard MPE logic implemented here.

## [◆](#aa8f22dd5eb56b8e73a54ccc5f9445ccb)noteOn()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPEInstrument::noteOn | ( | int | *midiChannel*, | |  |  | int | *midiNoteNumber*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *midiNoteOnVelocity* ) | | virtual |

Request a note-on on the given channel, with the given initial note number and velocity.

If the message arrives on a valid note channel, this will create a new [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") and call the noteAdded callback.

## [◆](#a3a27633a6f0ea1c8b37f23f42ada8f93)noteOff()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPEInstrument::noteOff | ( | int | *midiChannel*, | |  |  | int | *midiNoteNumber*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *midiNoteOffVelocity* ) | | virtual |

Request a note-off.

If there is a matching playing note, this will release the note (except if it is sustained by a sustain or sostenuto pedal) and call the noteReleased callback.

## [◆](#a7d854166cd35b184f423e9b657eb1b14)pitchbend()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPEInstrument::pitchbend | ( | int | *midiChannel*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *pitchbend* ) | | virtual |

Request a pitchbend on the given channel with the given value (in units of MIDI pitchwheel position).

Internally, this will determine whether the pitchwheel move is a per-note pitchbend or a master pitchbend (depending on midiChannel), take the correct per-note or master pitchbend range of the affected MPE zone, and apply the resulting pitchbend to the affected note(s) (if any).

References [pitchbend()](#a7d854166cd35b184f423e9b657eb1b14).

Referenced by [pitchbend()](#a7d854166cd35b184f423e9b657eb1b14).

## [◆](#a770d9e4d519c00ba514b7162b7991479)pressure()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPEInstrument::pressure | ( | int | *midiChannel*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *value* ) | | virtual |

Request a pressure change on the given channel with the given value.

This will modify the pressure dimension of the note currently held down on this channel (if any). If the channel is a zone master channel, the pressure change will be broadcast to all notes in this zone.

## [◆](#a4709c47d868c0fb9a9ee6509d96cc935)timbre()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPEInstrument::timbre | ( | int | *midiChannel*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *value* ) | | virtual |

Request a third dimension (timbre) change on the given channel with the given value.

This will modify the timbre dimension of the note currently held down on this channel (if any). If the channel is a zone master channel, the timbre change will be broadcast to all notes in this zone.

## [◆](#af3bc2e24470d81b3e1870a4e9deda8c1)polyAftertouch()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPEInstrument::polyAftertouch | ( | int | *midiChannel*, | |  |  | int | *midiNoteNumber*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *value* ) | | virtual |

Request a poly-aftertouch change for a given note number.

The change will be broadcast to all notes sharing the channel and note number of the change message.

## [◆](#ae0bc35316ebe65fbf7f3b8859b1912c4)sustainPedal()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPEInstrument::sustainPedal | ( | int | *midiChannel*, | |  |  | bool | *isDown* ) | | virtual |

Request a sustain pedal press or release.

If midiChannel is a zone's master channel, this will act on all notes in that zone; otherwise, nothing will happen.

## [◆](#a3b98972d7c2cf4a1cbd7785cb4d38c83)sostenutoPedal()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPEInstrument::sostenutoPedal | ( | int | *midiChannel*, | |  |  | bool | *isDown* ) | | virtual |

Request a sostenuto pedal press or release.

If midiChannel is a zone's master channel, this will act on all notes in that zone; otherwise, nothing will happen.

## [◆](#a95ab506abe3b9b92a12a7535f95ad971)releaseAllNotes()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MPEInstrument::releaseAllNotes | ( |  | ) |  |

Discard all currently playing notes.

This will also call the noteReleased listener callback for all of them.

## [◆](#a910b1ada260f36de06618ed1706446cd)getNumPlayingNotes()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPEInstrument::getNumPlayingNotes | ( |  | ) | const | | noexcept |

Returns the number of MPE notes currently played by the instrument.

## [◆](#a3deb19417bb313caf924a44aa92ce74d)getNote() [1/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MPENote](structjuce_1_1MPENote.html) juce::MPEInstrument::getNote | ( | int | *index* | ) | const | | noexcept |

Returns the note at the given index.

If there is no such note, returns an invalid [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note."). The notes are sorted such that the most recently added note is the last element.

References [getNote()](#a3deb19417bb313caf924a44aa92ce74d).

Referenced by [getNote()](#a3deb19417bb313caf924a44aa92ce74d), and [getNote()](#a7d49eefb815b75fac10591902299a53a).

## [◆](#a7d49eefb815b75fac10591902299a53a)getNote() [2/2]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MPENote](structjuce_1_1MPENote.html) juce::MPEInstrument::getNote | ( | int | *midiChannel*, | |  |  | int | *midiNoteNumber* ) const | | noexcept |

Returns the note currently playing on the given midiChannel with the specified initial MIDI note number, if there is such a note.

Otherwise, this returns an invalid [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") (check with note.isValid() before use!)

References [getNote()](#a3deb19417bb313caf924a44aa92ce74d).

## [◆](#a88d9d6b81ce37cee59b57fce51b571d4)getNoteWithID()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MPENote](structjuce_1_1MPENote.html) juce::MPEInstrument::getNoteWithID | ( | [uint16](namespacejuce.html#a271a58626ca6e9b8c4e0e6d70f4f197b) | *noteID* | ) | const | | noexcept |

Returns the note with a given ID.

References [getNoteWithID()](#a88d9d6b81ce37cee59b57fce51b571d4).

Referenced by [getNoteWithID()](#a88d9d6b81ce37cee59b57fce51b571d4).

## [◆](#a9d04b63f73241be3b9f224f744ff9735)getMostRecentNote()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MPENote](structjuce_1_1MPENote.html) juce::MPEInstrument::getMostRecentNote | ( | int | *midiChannel* | ) | const | | noexcept |

Returns the most recent note that is playing on the given midiChannel (this will be the note which has received the most recent note-on without a corresponding note-off), if there is such a note.

Otherwise, this returns an invalid [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") (check with note.isValid() before use!)

References [getMostRecentNote()](#a9d04b63f73241be3b9f224f744ff9735).

Referenced by [getMostRecentNote()](#a9d04b63f73241be3b9f224f744ff9735).

## [◆](#a18d1573a1ccf442660c1ff371deaa59f)getMostRecentNoteOtherThan()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MPENote](structjuce_1_1MPENote.html) juce::MPEInstrument::getMostRecentNoteOtherThan | ( | [MPENote](structjuce_1_1MPENote.html) | *otherThanThisNote* | ) | const | | noexcept |

Returns the most recent note that is not the note passed in.

If there is no such note, this returns an invalid [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") (check with note.isValid() before use!).

This helper method might be useful for some custom voice handling algorithms.

References [getMostRecentNoteOtherThan()](#a18d1573a1ccf442660c1ff371deaa59f).

Referenced by [getMostRecentNoteOtherThan()](#a18d1573a1ccf442660c1ff371deaa59f).

## [◆](#a84fd905fcf86d9bb146ce0141c23f622)addListener()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEInstrument::addListener | ( | [Listener](classjuce_1_1MPEInstrument_1_1Listener.html) \* | *listenerToAdd* | ) |  |

Adds a listener.

## [◆](#a8761fd91de095a4499e69cd17291e0af)removeListener()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEInstrument::removeListener | ( | [Listener](classjuce_1_1MPEInstrument_1_1Listener.html) \* | *listenerToRemove* | ) |  |

Removes a listener.

## [◆](#a3b7f0b7c1e5cb0a30209cbbfee435ec6)enableLegacyMode()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MPEInstrument::enableLegacyMode | ( | int | *pitchbendRange* = 2, |
|  |  | [Range](classjuce_1_1Range.html)< int > | *channelRange* = [Range](classjuce_1_1Range.html)< int >(1, 17) ) |

Puts the instrument into legacy mode.

If legacy mode is already enabled this method does nothing.

As a side effect, this will discard all currently playing notes, and call noteReleased for all of them.

This special zone layout mode is for backwards compatibility with non-MPE MIDI devices. In this mode, the instrument will ignore the current MPE zone layout. It will instead take a range of MIDI channels (default: all channels 1-16) and treat them as note channels, with no master channel. MIDI channels outside of this range will be ignored.

Parameters
:   |  |  |
    | --- | --- |
    | pitchbendRange | The note pitchbend range in semitones to use when in legacy mode. Must be between 0 and 96, otherwise behaviour is undefined. The default pitchbend range in legacy mode is +/- 2 semitones. |
    | channelRange | The range of MIDI channels to use for notes when in legacy mode. The default is to use all MIDI channels (1-16). |

To get out of legacy mode, set a new MPE zone layout using setZoneLayout.

## [◆](#a5fda1436baea1e5d1323b6e12abf2487)isLegacyModeEnabled()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPEInstrument::isLegacyModeEnabled | ( |  | ) | const | | noexcept |

Returns true if the instrument is in legacy mode, false otherwise.

## [◆](#aa8285876792109e92db3ce5c33a7a340)getLegacyModeChannelRange()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [Range](classjuce_1_1Range.html)< int > juce::MPEInstrument::getLegacyModeChannelRange | ( |  | ) | const | | noexcept |

Returns the range of MIDI channels (1-16) to be used for notes when in legacy mode.

References [getLegacyModeChannelRange()](#aa8285876792109e92db3ce5c33a7a340).

Referenced by [getLegacyModeChannelRange()](#aa8285876792109e92db3ce5c33a7a340).

## [◆](#a104419ec91438303513c0f07d649700d)setLegacyModeChannelRange()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEInstrument::setLegacyModeChannelRange | ( | [Range](classjuce_1_1Range.html)< int > | *channelRange* | ) |  |

Re-sets the range of MIDI channels (1-16) to be used for notes when in legacy mode.

References [setLegacyModeChannelRange()](#a104419ec91438303513c0f07d649700d).

Referenced by [setLegacyModeChannelRange()](#a104419ec91438303513c0f07d649700d).

## [◆](#ab3ec5ca1a310e245ca0ccaf418120f5f)getLegacyModePitchbendRange()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPEInstrument::getLegacyModePitchbendRange | ( |  | ) | const | | noexcept |

Returns the pitchbend range in semitones (0-96) to be used for notes when in legacy mode.

References [getLegacyModePitchbendRange()](#ab3ec5ca1a310e245ca0ccaf418120f5f).

Referenced by [getLegacyModePitchbendRange()](#ab3ec5ca1a310e245ca0ccaf418120f5f).

## [◆](#a4f24eeda81c8aebfa5f47db76fbe7323)setLegacyModePitchbendRange()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPEInstrument::setLegacyModePitchbendRange | ( | int | *pitchbendRange* | ) |  |

Re-sets the pitchbend range in semitones (0-96) to be used for notes when in legacy mode.

References [setLegacyModePitchbendRange()](#a4f24eeda81c8aebfa5f47db76fbe7323).

Referenced by [setLegacyModePitchbendRange()](#a4f24eeda81c8aebfa5f47db76fbe7323).

## Member Data Documentation

## [◆](#a40fa324a57681c41dfd8254937fe805f)lock

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [CriticalSection](classjuce_1_1CriticalSection.html) juce::MPEInstrument::lock | | protected |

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