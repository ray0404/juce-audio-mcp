- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiKeyboardState](classjuce_1_1MidiKeyboardState.html)

[Classes](#nested-classes) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MidiKeyboardState-members.html)

juce::MidiKeyboardState Class Reference

## Detailed Description

Represents a piano keyboard, keeping track of which keys are currently pressed.

This object can parse a stream of midi events, using them to update its idea of which keys are pressed for each individual midi channel.

When keys go up or down, it can broadcast these events to listener objects.

It also allows key up/down events to be triggered with its [noteOn()](#abf5a03498a4cdb64e2e5b6704268a3ef "Turns a specified note on.") and [noteOff()](#a36995e903f895d5ba0b6cc69d82cdf08 "Turns a specified note off.") methods, and midi messages for these events will be merged into the midi stream that gets processed by [processNextMidiBuffer()](#a0a838c354c34be0efcf5d77cdb111f57 "Scans a midi stream for up/down events and adds its own events to it.").

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiKeyboardState.h](juce__MidiKeyboardState_8h.html)

|  |  |
| --- | --- |
| Classes | |
| class | [Listener](classjuce_1_1MidiKeyboardState_1_1Listener.html) |
|  | Receives events from a [MidiKeyboardState](classjuce_1_1MidiKeyboardState.html "Represents a piano keyboard, keeping track of which keys are currently pressed.") object. [More...](classjuce_1_1MidiKeyboardState_1_1Listener.html#details) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiKeyboardState](#ab7742efe1bc30bef1f2586f89353dd32) () |
| void | [reset](#ada02b4b585e87ad5652a5e04731c277e) () |
|  | Resets the state of the object. |
| bool | [isNoteOn](#a610d0a3f49428a98007d4d1d9b024c71) (int midiChannel, int midiNoteNumber) const noexcept |
|  | Returns true if the given midi key is currently held down for the given midi channel. |
| bool | [isNoteOnForChannels](#addac49b087ed0f08b57177b6bbfe8852) (int midiChannelMask, int midiNoteNumber) const noexcept |
|  | Returns true if the given midi key is currently held down on any of a set of midi channels. |
| void | [noteOn](#abf5a03498a4cdb64e2e5b6704268a3ef) (int midiChannel, int midiNoteNumber, float velocity) |
|  | Turns a specified note on. |
| void | [noteOff](#a36995e903f895d5ba0b6cc69d82cdf08) (int midiChannel, int midiNoteNumber, float velocity) |
|  | Turns a specified note off. |
| void | [allNotesOff](#a46d0b0c6f05f3b09986791078603f8e1) (int midiChannel) |
|  | This will turn off any currently-down notes for the given midi channel. |
| void | [processNextMidiEvent](#a483eedc5c4d185436eed23fbede739f8) (const [MidiMessage](classjuce_1_1MidiMessage.html) &message) |
|  | Looks at a key-up/down event and uses it to update the state of this object. |
| void | [processNextMidiBuffer](#a0a838c354c34be0efcf5d77cdb111f57) ([MidiBuffer](classjuce_1_1MidiBuffer.html) &buffer, int startSample, int numSamples, bool injectIndirectEvents) |
|  | Scans a midi stream for up/down events and adds its own events to it. |
| void | [addListener](#a1ea9aad6299de3f12896bff0d7346250) ([Listener](classjuce_1_1MidiKeyboardState_1_1Listener.html) \*listener) |
|  | Registers a listener for callbacks when keys go up or down. |
| void | [removeListener](#a50d4430dd92295409414772c4c2e4168) ([Listener](classjuce_1_1MidiKeyboardState_1_1Listener.html) \*listener) |
|  | Deregisters a listener. |

## Constructors and Destructors

## [◆](#ab7742efe1bc30bef1f2586f89353dd32)MidiKeyboardState()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::MidiKeyboardState::MidiKeyboardState | ( |  | ) |  |

Referenced by [juce::MidiKeyboardState::Listener::handleNoteOff()](classjuce_1_1MidiKeyboardState_1_1Listener.html#aaa5213ec83881e55a707c404adca6ebf), [juce::MidiKeyboardState::Listener::handleNoteOn()](classjuce_1_1MidiKeyboardState_1_1Listener.html#aad65c7742412c11172b4f4c9dce802e5), and [removeListener()](#a50d4430dd92295409414772c4c2e4168).

## Member Functions

## [◆](#ada02b4b585e87ad5652a5e04731c277e)reset()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MidiKeyboardState::reset | ( |  | ) |  |

Resets the state of the object.

All internal data for all the channels is reset, but no events are sent as a result.

If you want to release any keys that are currently down, and to send out note-up midi messages for this, use the [allNotesOff()](#a46d0b0c6f05f3b09986791078603f8e1 "This will turn off any currently-down notes for the given midi channel.") method instead.

## [◆](#a610d0a3f49428a98007d4d1d9b024c71)isNoteOn()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::MidiKeyboardState::isNoteOn | ( | int | *midiChannel*, | |  |  | int | *midiNoteNumber* ) const | | noexcept |

Returns true if the given midi key is currently held down for the given midi channel.

The channel number must be between 1 and 16. If you want to see if any notes are on for a range of channels, use the [isNoteOnForChannels()](#addac49b087ed0f08b57177b6bbfe8852 "Returns true if the given midi key is currently held down on any of a set of midi channels.") method.

## [◆](#addac49b087ed0f08b57177b6bbfe8852)isNoteOnForChannels()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::MidiKeyboardState::isNoteOnForChannels | ( | int | *midiChannelMask*, | |  |  | int | *midiNoteNumber* ) const | | noexcept |

Returns true if the given midi key is currently held down on any of a set of midi channels.

The channel mask has a bit set for each midi channel you want to test for - bit 0 = midi channel 1, bit 1 = midi channel 2, etc.

If a note is on for at least one of the specified channels, this returns true.

## [◆](#abf5a03498a4cdb64e2e5b6704268a3ef)noteOn()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiKeyboardState::noteOn | ( | int | *midiChannel*, |
|  |  | int | *midiNoteNumber*, |
|  |  | float | *velocity* ) |

Turns a specified note on.

This will cause a suitable midi note-on event to be injected into the midi buffer during the next call to [processNextMidiBuffer()](#a0a838c354c34be0efcf5d77cdb111f57 "Scans a midi stream for up/down events and adds its own events to it.").

It will also trigger a synchronous callback to the listeners to tell them that the key has gone down.

## [◆](#a36995e903f895d5ba0b6cc69d82cdf08)noteOff()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiKeyboardState::noteOff | ( | int | *midiChannel*, |
|  |  | int | *midiNoteNumber*, |
|  |  | float | *velocity* ) |

Turns a specified note off.

This will cause a suitable midi note-off event to be injected into the midi buffer during the next call to [processNextMidiBuffer()](#a0a838c354c34be0efcf5d77cdb111f57 "Scans a midi stream for up/down events and adds its own events to it.").

It will also trigger a synchronous callback to the listeners to tell them that the key has gone up.

But if the note isn't actually down for the given channel, this method will in fact do nothing.

## [◆](#a46d0b0c6f05f3b09986791078603f8e1)allNotesOff()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiKeyboardState::allNotesOff | ( | int | *midiChannel* | ) |  |

This will turn off any currently-down notes for the given midi channel.

If you pass 0 for the midi channel, it will in fact turn off all notes on all channels.

Calling this method will make calls to [noteOff()](#a36995e903f895d5ba0b6cc69d82cdf08 "Turns a specified note off."), so can trigger synchronous callbacks and events being added to the midi stream.

## [◆](#a483eedc5c4d185436eed23fbede739f8)processNextMidiEvent()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiKeyboardState::processNextMidiEvent | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & | *message* | ) |  |

Looks at a key-up/down event and uses it to update the state of this object.

To process a buffer full of midi messages, use the [processNextMidiBuffer()](#a0a838c354c34be0efcf5d77cdb111f57 "Scans a midi stream for up/down events and adds its own events to it.") method instead.

## [◆](#a0a838c354c34be0efcf5d77cdb111f57)processNextMidiBuffer()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiKeyboardState::processNextMidiBuffer | ( | [MidiBuffer](classjuce_1_1MidiBuffer.html) & | *buffer*, |
|  |  | int | *startSample*, |
|  |  | int | *numSamples*, |
|  |  | bool | *injectIndirectEvents* ) |

Scans a midi stream for up/down events and adds its own events to it.

This will look for any up/down events and use them to update the internal state, synchronously making suitable callbacks to the listeners.

If injectIndirectEvents is true, then midi events to produce the recent [noteOn()](#abf5a03498a4cdb64e2e5b6704268a3ef "Turns a specified note on.") and [noteOff()](#a36995e903f895d5ba0b6cc69d82cdf08 "Turns a specified note off.") calls will be added into the buffer.

Only the section of the buffer whose timestamps are between startSample and (startSample + numSamples) will be affected, and any events added will be placed between these times.

If you're going to use this method, you'll need to keep calling it regularly for it to work satisfactorily.

To process a single midi event at a time, use the [processNextMidiEvent()](#a483eedc5c4d185436eed23fbede739f8 "Looks at a key-up/down event and uses it to update the state of this object.") method instead.

## [◆](#a1ea9aad6299de3f12896bff0d7346250)addListener()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiKeyboardState::addListener | ( | [Listener](classjuce_1_1MidiKeyboardState_1_1Listener.html) \* | *listener* | ) |  |

Registers a listener for callbacks when keys go up or down.

See also
:   [removeListener](#a50d4430dd92295409414772c4c2e4168 "Deregisters a listener.")

## [◆](#a50d4430dd92295409414772c4c2e4168)removeListener()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiKeyboardState::removeListener | ( | [Listener](classjuce_1_1MidiKeyboardState_1_1Listener.html) \* | *listener* | ) |  |

Deregisters a listener.

See also
:   [addListener](#a1ea9aad6299de3f12896bff0d7346250 "Registers a listener for callbacks when keys go up or down.")

References [MidiKeyboardState()](#ab7742efe1bc30bef1f2586f89353dd32).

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