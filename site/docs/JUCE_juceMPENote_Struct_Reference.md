- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPENote](structjuce_1_1MPENote.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[Public Attributes](#pub-attribs) |
[List of all members](structjuce_1_1MPENote-members.html)

juce::MPENote Struct Reference

## Detailed Description

This struct represents a playing MPE note.

A note is identified by a unique ID, or alternatively, by a MIDI channel and an initial note. It is characterised by five dimensions of continuous expressive control. Their current values are represented as [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") objects.

See also
:   [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.")

---

The documentation for this struct was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPENote.h](juce__MPENote_8h.html)

|  |  |
| --- | --- |
| Public Types | |
| enum | [KeyState](#a3bc29d451148a39a66a03afb683a28ef) { [off](#a3bc29d451148a39a66a03afb683a28efa5f4ff043fb23a8508e7616c6c20ead95) = 0 , [keyDown](#a3bc29d451148a39a66a03afb683a28efa247ea94a05110b8b6e6aa9d55501537f) = 1 , [sustained](#a3bc29d451148a39a66a03afb683a28efae55e0cb9bfff5197fba070ac81dbcf57) = 2 , [keyDownAndSustained](#a3bc29d451148a39a66a03afb683a28efa79c7ce8a1bec689942e99179a09c2155) = 3 } |
|  | Possible values for the note key state. [More...](#a3bc29d451148a39a66a03afb683a28ef) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPENote](#af3da98954e2088a36fc4333c355f7297) (int [midiChannel](#adb210a9986d54bcbf983f404f0757823), int [initialNote](#aa6b88078f19cacd8a5313c434e468178), [MPEValue](classjuce_1_1MPEValue.html) velocity, [MPEValue](classjuce_1_1MPEValue.html) [pitchbend](#a991177b0f3dedcb88fbdfbe3e4ab138c), [MPEValue](classjuce_1_1MPEValue.html) [pressure](#aaa3f79337f278df7cf5d1a213b98a1e4), [MPEValue](classjuce_1_1MPEValue.html) [timbre](#a90f5c22ee6191a00099b8c412de36b27), [KeyState](#a3bc29d451148a39a66a03afb683a28ef) [keyState](#ae4ad7f64b101086591572dce66d25110)=[MPENote::keyDown](#a3bc29d451148a39a66a03afb683a28efa247ea94a05110b8b6e6aa9d55501537f)) noexcept |
|  | Constructor. |
|  | [MPENote](#aca5777f4d591c074b60adb2fbd2414fb) () noexcept |
|  | Default constructor. |
| bool | [isValid](#aefda194d8fde991181276b0534f83083) () const noexcept |
|  | Checks whether the MPE note is valid. |
| double | [getFrequencyInHertz](#abfb900310b2b4da17d74bf3930443533) (double frequencyOfA=440.0) const noexcept |
|  | Returns the current frequency of the note in Hertz. |
| bool | [operator==](#af4f52b9c95663c71b800448dc8e68592) (const [MPENote](#af3da98954e2088a36fc4333c355f7297) &other) const noexcept |
|  | Returns true if two notes are the same, determined by their unique ID. |
| bool | [operator!=](#ad8a44b3a2c6f1b67fe7956136c5208a6) (const [MPENote](#af3da98954e2088a36fc4333c355f7297) &other) const noexcept |
|  | Returns true if two notes are different notes, determined by their unique ID. |

|  |  |
| --- | --- |
| Public Attributes | |
| [uint16](namespacejuce.html#a271a58626ca6e9b8c4e0e6d70f4f197b) | [noteID](#a6a9a56f6bebc36b8617da632a261d0d2) = 0 |
|  | A unique ID. |
| [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) | [midiChannel](#adb210a9986d54bcbf983f404f0757823) = 0 |
|  | The MIDI channel which this note uses. |
| [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) | [initialNote](#aa6b88078f19cacd8a5313c434e468178) = 0 |
|  | The MIDI note number that was sent when the note was triggered. |
| [MPEValue](classjuce_1_1MPEValue.html) | [noteOnVelocity](#a87d72a272579c8d6515192b4454f466f) { [MPEValue::minValue](classjuce_1_1MPEValue.html#a03b44b4cab2b6a25c2273e7503217650)() } |
|  | The velocity ("strike") of the note-on. |
| [MPEValue](classjuce_1_1MPEValue.html) | [pitchbend](#a991177b0f3dedcb88fbdfbe3e4ab138c) { [MPEValue::centreValue](classjuce_1_1MPEValue.html#a26ea99fd69867275b59017b990cc1b8f)() } |
|  | Current per-note pitchbend of the note (in units of MIDI pitchwheel position). |
| [MPEValue](classjuce_1_1MPEValue.html) | [pressure](#aaa3f79337f278df7cf5d1a213b98a1e4) { [MPEValue::centreValue](classjuce_1_1MPEValue.html#a26ea99fd69867275b59017b990cc1b8f)() } |
|  | Current pressure with which the note is held down. |
| [MPEValue](classjuce_1_1MPEValue.html) | [initialTimbre](#ab54231c0ad8a4415e5d65da249638e66) { [MPEValue::centreValue](classjuce_1_1MPEValue.html#a26ea99fd69867275b59017b990cc1b8f)() } |
|  | Initial value of timbre when the note was triggered. |
| [MPEValue](classjuce_1_1MPEValue.html) | [timbre](#a90f5c22ee6191a00099b8c412de36b27) { [MPEValue::centreValue](classjuce_1_1MPEValue.html#a26ea99fd69867275b59017b990cc1b8f)() } |
|  | Current value of the note's third expressive dimension, typically encoding some kind of timbre parameter. |
| [MPEValue](classjuce_1_1MPEValue.html) | [noteOffVelocity](#ae45411c42fa4e59a3482c4c3ff00f9ed) { [MPEValue::minValue](classjuce_1_1MPEValue.html#a03b44b4cab2b6a25c2273e7503217650)() } |
|  | The release velocity ("lift") of the note after a note-off has been received. |
| double | [totalPitchbendInSemitones](#aca4094fa8dc981828d41599bd57a56b6) |
|  | Current effective pitchbend of the note in units of semitones, relative to initialNote. |
| [KeyState](#a3bc29d451148a39a66a03afb683a28ef) | [keyState](#ae4ad7f64b101086591572dce66d25110) { [MPENote::off](#a3bc29d451148a39a66a03afb683a28efa5f4ff043fb23a8508e7616c6c20ead95) } |
|  | Current key state. |

## Member Enums

## [◆](#a3bc29d451148a39a66a03afb683a28ef)KeyState

|  |
| --- |
| enum [juce::MPENote::KeyState](#a3bc29d451148a39a66a03afb683a28ef) |

Possible values for the note key state.

| Enumerator | |
| --- | --- |
| off | The key is up (off). |
| keyDown | The note key is currently down (pressed). |
| sustained | The note is sustained (by a sustain or sostenuto pedal). |
| keyDownAndSustained | The note key is down and sustained (by a sustain or sostenuto pedal). |

## Constructors and Destructors

## [◆](#af3da98954e2088a36fc4333c355f7297)MPENote() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::MPENote::MPENote | ( | int | *midiChannel*, | |  |  | int | *initialNote*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *velocity*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *pitchbend*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *pressure*, | |  |  | [MPEValue](classjuce_1_1MPEValue.html) | *timbre*, | |  |  | [KeyState](#a3bc29d451148a39a66a03afb683a28ef) | *keyState* = [MPENote::keyDown](#a3bc29d451148a39a66a03afb683a28efa247ea94a05110b8b6e6aa9d55501537f) ) | | noexcept |

Constructor.

Parameters
:   |  |  |
    | --- | --- |
    | [midiChannel](#adb210a9986d54bcbf983f404f0757823 "The MIDI channel which this note uses.") | The MIDI channel of the note, between 2 and 15. (Channel 1 and channel 16 can never be note channels in MPE). |
    | [initialNote](#aa6b88078f19cacd8a5313c434e468178 "The MIDI note number that was sent when the note was triggered.") | The MIDI note number, between 0 and 127. |
    | velocity | The note-on velocity of the note. |
    | [pitchbend](#a991177b0f3dedcb88fbdfbe3e4ab138c "Current per-note pitchbend of the note (in units of MIDI pitchwheel position).") | The initial per-note pitchbend of the note. |
    | [pressure](#aaa3f79337f278df7cf5d1a213b98a1e4 "Current pressure with which the note is held down.") | The initial pressure of the note. |
    | [timbre](#a90f5c22ee6191a00099b8c412de36b27 "Current value of the note's third expressive dimension, typically encoding some kind of timbre parame...") | The timbre value of the note. |
    | [keyState](#ae4ad7f64b101086591572dce66d25110 "Current key state.") | The key state of the note (whether the key is down and/or the note is sustained). This value must not be [MPENote::off](#a3bc29d451148a39a66a03afb683a28efa5f4ff043fb23a8508e7616c6c20ead95 "The key is up (off)."), since you are triggering a new note. (If not specified, the default value will be [MPENote::keyDown](#a3bc29d451148a39a66a03afb683a28efa247ea94a05110b8b6e6aa9d55501537f "The note key is currently down (pressed).").) |

References [initialNote](#aa6b88078f19cacd8a5313c434e468178), [keyDown](#a3bc29d451148a39a66a03afb683a28efa247ea94a05110b8b6e6aa9d55501537f), [keyState](#ae4ad7f64b101086591572dce66d25110), [midiChannel](#adb210a9986d54bcbf983f404f0757823), [pitchbend](#a991177b0f3dedcb88fbdfbe3e4ab138c), [pressure](#aaa3f79337f278df7cf5d1a213b98a1e4), and [timbre](#a90f5c22ee6191a00099b8c412de36b27).

Referenced by [operator!=()](#ad8a44b3a2c6f1b67fe7956136c5208a6), and [operator==()](#af4f52b9c95663c71b800448dc8e68592).

## [◆](#aca5777f4d591c074b60adb2fbd2414fb)MPENote() [2/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MPENote::MPENote | ( |  | ) |  | | noexcept |

Default constructor.

Constructs an invalid MPE note (a note with the key state [MPENote::off](#a3bc29d451148a39a66a03afb683a28efa5f4ff043fb23a8508e7616c6c20ead95 "The key is up (off).") and an invalid MIDI channel. The only allowed use for such a note is to call [isValid()](#aefda194d8fde991181276b0534f83083 "Checks whether the MPE note is valid.") on it; everything else is undefined behaviour.

## Member Functions

## [◆](#aefda194d8fde991181276b0534f83083)isValid()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPENote::isValid | ( |  | ) | const | | noexcept |

Checks whether the MPE note is valid.

References [isValid()](#aefda194d8fde991181276b0534f83083).

Referenced by [isValid()](#aefda194d8fde991181276b0534f83083).

## [◆](#abfb900310b2b4da17d74bf3930443533)getFrequencyInHertz()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | double juce::MPENote::getFrequencyInHertz | ( | double | *frequencyOfA* = 440.0 | ) | const | | noexcept |

Returns the current frequency of the note in Hertz.

This is the sum of the initialNote and the totalPitchbendInSemitones, converted to Hertz.

## [◆](#af4f52b9c95663c71b800448dc8e68592)operator==()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPENote::operator== | ( | const [MPENote](#af3da98954e2088a36fc4333c355f7297) & | *other* | ) | const | | noexcept |

Returns true if two notes are the same, determined by their unique ID.

References [MPENote()](#af3da98954e2088a36fc4333c355f7297).

## [◆](#ad8a44b3a2c6f1b67fe7956136c5208a6)operator!=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPENote::operator!= | ( | const [MPENote](#af3da98954e2088a36fc4333c355f7297) & | *other* | ) | const | | noexcept |

Returns true if two notes are different notes, determined by their unique ID.

References [MPENote()](#af3da98954e2088a36fc4333c355f7297).

## Member Data Documentation

## [◆](#a6a9a56f6bebc36b8617da632a261d0d2)noteID

|  |
| --- |
| [uint16](namespacejuce.html#a271a58626ca6e9b8c4e0e6d70f4f197b) juce::MPENote::noteID = 0 |

A unique ID.

Useful to distinguish the note from other simultaneously sounding notes that may use the same note number or MIDI channel. This should never change during the lifetime of a note object.

## [◆](#adb210a9986d54bcbf983f404f0757823)midiChannel

|  |
| --- |
| [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) juce::MPENote::midiChannel = 0 |

The MIDI channel which this note uses.

This should never change during the lifetime of an [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") object.

Referenced by [MPENote()](#af3da98954e2088a36fc4333c355f7297).

## [◆](#aa6b88078f19cacd8a5313c434e468178)initialNote

|  |
| --- |
| [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) juce::MPENote::initialNote = 0 |

The MIDI note number that was sent when the note was triggered.

This should never change during the lifetime of an [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") object.

Referenced by [MPENote()](#af3da98954e2088a36fc4333c355f7297).

## [◆](#a87d72a272579c8d6515192b4454f466f)noteOnVelocity

|  |
| --- |
| [MPEValue](classjuce_1_1MPEValue.html) juce::MPENote::noteOnVelocity { [MPEValue::minValue](classjuce_1_1MPEValue.html#a03b44b4cab2b6a25c2273e7503217650)() } |

The velocity ("strike") of the note-on.

This dimension will stay constant after the note has been turned on.

## [◆](#a991177b0f3dedcb88fbdfbe3e4ab138c)pitchbend

|  |
| --- |
| [MPEValue](classjuce_1_1MPEValue.html) juce::MPENote::pitchbend { [MPEValue::centreValue](classjuce_1_1MPEValue.html#a26ea99fd69867275b59017b990cc1b8f)() } |

Current per-note pitchbend of the note (in units of MIDI pitchwheel position).

This dimension can be modulated while the note sounds.

Note: This value is not aware of the currently used pitchbend range, or an additional master pitchbend that may be simultaneously applied. To compute the actual effective pitchbend of an [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note."), you should probably use the member totalPitchbendInSemitones instead.

See also
:   [totalPitchbendInSemitones](#aca4094fa8dc981828d41599bd57a56b6 "Current effective pitchbend of the note in units of semitones, relative to initialNote."), [getFrequencyInHertz](#abfb900310b2b4da17d74bf3930443533 "Returns the current frequency of the note in Hertz.")

Referenced by [MPENote()](#af3da98954e2088a36fc4333c355f7297).

## [◆](#aaa3f79337f278df7cf5d1a213b98a1e4)pressure

|  |
| --- |
| [MPEValue](classjuce_1_1MPEValue.html) juce::MPENote::pressure { [MPEValue::centreValue](classjuce_1_1MPEValue.html#a26ea99fd69867275b59017b990cc1b8f)() } |

Current pressure with which the note is held down.

This dimension can be modulated while the note sounds.

Referenced by [MPENote()](#af3da98954e2088a36fc4333c355f7297).

## [◆](#ab54231c0ad8a4415e5d65da249638e66)initialTimbre

|  |
| --- |
| [MPEValue](classjuce_1_1MPEValue.html) juce::MPENote::initialTimbre { [MPEValue::centreValue](classjuce_1_1MPEValue.html#a26ea99fd69867275b59017b990cc1b8f)() } |

Initial value of timbre when the note was triggered.

This should never change during the lifetime of an [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") object.

## [◆](#a90f5c22ee6191a00099b8c412de36b27)timbre

|  |
| --- |
| [MPEValue](classjuce_1_1MPEValue.html) juce::MPENote::timbre { [MPEValue::centreValue](classjuce_1_1MPEValue.html#a26ea99fd69867275b59017b990cc1b8f)() } |

Current value of the note's third expressive dimension, typically encoding some kind of timbre parameter.

This dimension can be modulated while the note sounds.

Referenced by [MPENote()](#af3da98954e2088a36fc4333c355f7297).

## [◆](#ae45411c42fa4e59a3482c4c3ff00f9ed)noteOffVelocity

|  |
| --- |
| [MPEValue](classjuce_1_1MPEValue.html) juce::MPENote::noteOffVelocity { [MPEValue::minValue](classjuce_1_1MPEValue.html#a03b44b4cab2b6a25c2273e7503217650)() } |

The release velocity ("lift") of the note after a note-off has been received.

This dimension will only have a meaningful value after a note-off has been received for the note (and keyState is set to [MPENote::off](#a3bc29d451148a39a66a03afb683a28efa5f4ff043fb23a8508e7616c6c20ead95 "The key is up (off).") or [MPENote::sustained](#a3bc29d451148a39a66a03afb683a28efae55e0cb9bfff5197fba070ac81dbcf57 "The note is sustained (by a sustain or sostenuto pedal).")). Initially, the value is undefined.

## [◆](#aca4094fa8dc981828d41599bd57a56b6)totalPitchbendInSemitones

|  |
| --- |
| double juce::MPENote::totalPitchbendInSemitones |

Current effective pitchbend of the note in units of semitones, relative to initialNote.

You should use this to compute the actual effective pitch of the note. This value is computed and set by an [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.") to the sum of the per-note pitchbend value (stored in MPEValue::pitchbend) and the master pitchbend of the MPE zone, weighted with the per-note pitchbend range and master pitchbend range of the zone, respectively.

See also
:   [getFrequencyInHertz](#abfb900310b2b4da17d74bf3930443533 "Returns the current frequency of the note in Hertz.")

## [◆](#ae4ad7f64b101086591572dce66d25110)keyState

|  |
| --- |
| [KeyState](#a3bc29d451148a39a66a03afb683a28ef) juce::MPENote::keyState { [MPENote::off](#a3bc29d451148a39a66a03afb683a28efa5f4ff043fb23a8508e7616c6c20ead95) } |

Current key state.

Indicates whether the note key is currently down (pressed) and/or the note is sustained (by a sustain or sostenuto pedal).

Referenced by [MPENote()](#af3da98954e2088a36fc4333c355f7297).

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