- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html)

[Classes](#nested-classes) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MidiMessageSequence-members.html)

juce::MidiMessageSequence Class Reference

## Detailed Description

A sequence of timestamped midi messages.

This allows the sequence to be manipulated, and also to be read from and written to a standard midi file.

See also
:   [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message."), [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiMessageSequence.h](juce__MidiMessageSequence_8h.html)

|  |  |
| --- | --- |
| Classes | |
| class | [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) |
|  | Structure used to hold midi events in the sequence. [More...](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html#details) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) () |
|  | Creates an empty midi sequence object. |
|  | [MidiMessageSequence](#ac7dc0538f8337116e69c3b985bb90e7a) (const MidiMessageSequence &) |
|  | Creates a copy of another sequence. |
| [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & | [operator=](#ade997411b2f15c7237137d00218ecda5) (const [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) &) |
|  | Replaces this sequence with another one. |
|  | [MidiMessageSequence](#a973a68a287e3e0a4554cc297fef1bacd) (MidiMessageSequence &&) noexcept |
|  | Move constructor. |
| [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & | [operator=](#abbf0eefb3ebc3b670b2629306089de36) ([MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) &&) noexcept |
|  | Move assignment operator. |
| void | [clear](#a0c966f7ffaae45890cfa6e369c0f3153) () |
|  | Clears the sequence. |
| int | [getNumEvents](#acf624067e38220b8608a0673b94f3eb1) () const noexcept |
|  | Returns the number of events in the sequence. |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \* | [getEventPointer](#a2579ac070054374519e408fd9056dd51) (int index) const noexcept |
|  | Returns a pointer to one of the events. |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*\* | [begin](#ad249fdf9523cf1a73a13f24d37a4b4d3) () noexcept |
|  | Iterator for the list of MidiEventHolders. |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*const \* | [begin](#a08f61d7a539abbf72b72caa8c3463e8a) () const noexcept |
|  | Iterator for the list of MidiEventHolders. |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*\* | [end](#a08e558c89edb969ba459b5146c9a30c8) () noexcept |
|  | Iterator for the list of MidiEventHolders. |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*const \* | [end](#a006fcdb089c2e047f400ce026c04ff2c) () const noexcept |
|  | Iterator for the list of MidiEventHolders. |
| double | [getTimeOfMatchingKeyUp](#a2e59061eb485d37d705686762eacd640) (int index) const noexcept |
|  | Returns the time of the note-up that matches the note-on at this index. |
| int | [getIndexOfMatchingKeyUp](#a5a273ab3e69c11622528d3a4a46914e3) (int index) const noexcept |
|  | Returns the index of the note-up that matches the note-on at this index. |
| int | [getIndexOf](#a41595f83a4be2de82cab84e855430d55) (const [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*event) const noexcept |
|  | Returns the index of an event. |
| int | [getNextIndexAtTime](#abb01a89d86a5231ff84843d56b8cea87) (double timeStamp) const noexcept |
|  | Returns the index of the first event on or after the given timestamp. |
| double | [getStartTime](#a9b764e6e4923cae9d614edd1f763a9d4) () const noexcept |
|  | Returns the timestamp of the first event in the sequence. |
| double | [getEndTime](#aa4f04e575d5c478c77f2167f3376d99c) () const noexcept |
|  | Returns the timestamp of the last event in the sequence. |
| double | [getEventTime](#a099c6ba235817e0ab9ff990d8db5de65) (int index) const noexcept |
|  | Returns the timestamp of the event at a given index. |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \* | [addEvent](#a870d619c82423d5070d4e99c14f6a41c) (const [MidiMessage](classjuce_1_1MidiMessage.html) &newMessage, double timeAdjustment=0) |
|  | Inserts a midi message into the sequence. |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \* | [addEvent](#a71ebfade0b8382f46cf001a2c8c2b7bd) ([MidiMessage](classjuce_1_1MidiMessage.html) &&newMessage, double timeAdjustment=0) |
|  | Inserts a midi message into the sequence. |
| void | [deleteEvent](#a9d1709f7b21dab30a3b06dbdcbc8f4da) (int index, bool deleteMatchingNoteUp) |
|  | Deletes one of the events in the sequence. |
| void | [addSequence](#acfbfcf0940a50bc4cd33c06b912cb3f3) (const [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) &other, double timeAdjustmentDelta, double firstAllowableDestTime, double endOfAllowableDestTimes) |
|  | Merges another sequence into this one. |
| void | [addSequence](#a68d242c6938afaed0c9110668dd60c58) (const [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) &other, double timeAdjustmentDelta) |
|  | Merges another sequence into this one. |
| void | [updateMatchedPairs](#a42c636f2d5706e772503f52b348808c0) () noexcept |
|  | Makes sure all the note-on and note-off pairs are up-to-date. |
| void | [sort](#a943c8842e793275b206551d37d8c2ca0) () noexcept |
|  | Forces a sort of the sequence. |
| void | [extractMidiChannelMessages](#a05c5cab49af590ae186fbc67f04c53e5) (int channelNumberToExtract, [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) &destSequence, bool alsoIncludeMetaEvents) const |
|  | Copies all the messages for a particular midi channel to another sequence. |
| void | [extractSysExMessages](#af6384e278b4c8152259eb75b2759b3d6) ([MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) &destSequence) const |
|  | Copies all midi sys-ex messages to another sequence. |
| void | [deleteMidiChannelMessages](#a9143b613696f40f5e802e4bddc85759d) (int channelNumberToRemove) |
|  | Removes any messages in this sequence that have a specific midi channel. |
| void | [deleteSysExMessages](#a0ad1d858df5e7d68ec8fba933ab05e3f) () |
|  | Removes any sys-ex messages from this sequence. |
| void | [addTimeToMessages](#a7c6a10640092916b26ee23387538da0f) (double deltaTime) noexcept |
|  | Adds an offset to the timestamps of all events in the sequence. |
| void | [createControllerUpdatesForTime](#a1dce4562d31aa42babb74db134124ec3) (int channelNumber, double time, [Array](classjuce_1_1Array.html)< [MidiMessage](classjuce_1_1MidiMessage.html) > &resultMessages) |
|  | Scans through the sequence to determine the state of any midi controllers at a given time. |
| void | [swapWith](#a7e59099a0aa20a1cb3c18448c13cebd4) ([MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) &) noexcept |
|  | Swaps this sequence with another one. |

## Constructors and Destructors

## [◆](#a19b6324b68f52400a46632bc571afca8)MidiMessageSequence() [1/3]

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::MidiMessageSequence::MidiMessageSequence | ( |  | ) |  |

Creates an empty midi sequence object.

Referenced by [addSequence()](#a68d242c6938afaed0c9110668dd60c58), [addSequence()](#acfbfcf0940a50bc4cd33c06b912cb3f3), [extractMidiChannelMessages()](#a05c5cab49af590ae186fbc67f04c53e5), [extractSysExMessages()](#af6384e278b4c8152259eb75b2759b3d6), [MidiFile](#a8087bdf74a689fc1cfde5ca6b6482a41), [MidiMessageSequence()](#ac7dc0538f8337116e69c3b985bb90e7a), [MidiMessageSequence()](#a973a68a287e3e0a4554cc297fef1bacd), [operator=()](#ade997411b2f15c7237137d00218ecda5), [operator=()](#abbf0eefb3ebc3b670b2629306089de36), and [swapWith()](#a7e59099a0aa20a1cb3c18448c13cebd4).

## [◆](#ac7dc0538f8337116e69c3b985bb90e7a)MidiMessageSequence() [2/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MidiMessageSequence::MidiMessageSequence | ( | const MidiMessageSequence & |  | ) |  |

Creates a copy of another sequence.

References [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8).

## [◆](#a973a68a287e3e0a4554cc297fef1bacd)MidiMessageSequence() [3/3]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::MidiMessageSequence::MidiMessageSequence | ( | MidiMessageSequence && |  | ) |  | | noexcept |

Move constructor.

References [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8).

## Member Functions

## [◆](#ade997411b2f15c7237137d00218ecda5)operator=() [1/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & juce::MidiMessageSequence::operator= | ( | const [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & |  | ) |  |

Replaces this sequence with another one.

References [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8).

## [◆](#abbf0eefb3ebc3b670b2629306089de36)operator=() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & juce::MidiMessageSequence::operator= | ( | [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) && |  | ) |  | | noexcept |

Move assignment operator.

References [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8).

## [◆](#a0c966f7ffaae45890cfa6e369c0f3153)clear()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MidiMessageSequence::clear | ( |  | ) |  |

Clears the sequence.

## [◆](#acf624067e38220b8608a0673b94f3eb1)getNumEvents()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessageSequence::getNumEvents | ( |  | ) | const | | noexcept |

Returns the number of events in the sequence.

## [◆](#a2579ac070054374519e408fd9056dd51)getEventPointer()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \* juce::MidiMessageSequence::getEventPointer | ( | int | *index* | ) | const | | noexcept |

Returns a pointer to one of the events.

References [getEventPointer()](#a2579ac070054374519e408fd9056dd51).

Referenced by [getEventPointer()](#a2579ac070054374519e408fd9056dd51).

## [◆](#ad249fdf9523cf1a73a13f24d37a4b4d3)begin() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*\* juce::MidiMessageSequence::begin | ( |  | ) |  | | noexcept |

Iterator for the list of MidiEventHolders.

References [begin()](#ad249fdf9523cf1a73a13f24d37a4b4d3).

Referenced by [begin()](#a08f61d7a539abbf72b72caa8c3463e8a), and [begin()](#ad249fdf9523cf1a73a13f24d37a4b4d3).

## [◆](#a08f61d7a539abbf72b72caa8c3463e8a)begin() [2/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*const \* juce::MidiMessageSequence::begin | ( |  | ) | const | | noexcept |

Iterator for the list of MidiEventHolders.

References [begin()](#ad249fdf9523cf1a73a13f24d37a4b4d3).

## [◆](#a08e558c89edb969ba459b5146c9a30c8)end() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*\* juce::MidiMessageSequence::end | ( |  | ) |  | | noexcept |

Iterator for the list of MidiEventHolders.

References [end()](#a08e558c89edb969ba459b5146c9a30c8).

Referenced by [end()](#a006fcdb089c2e047f400ce026c04ff2c), and [end()](#a08e558c89edb969ba459b5146c9a30c8).

## [◆](#a006fcdb089c2e047f400ce026c04ff2c)end() [2/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \*const \* juce::MidiMessageSequence::end | ( |  | ) | const | | noexcept |

Iterator for the list of MidiEventHolders.

References [end()](#a08e558c89edb969ba459b5146c9a30c8).

## [◆](#a2e59061eb485d37d705686762eacd640)getTimeOfMatchingKeyUp()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | double juce::MidiMessageSequence::getTimeOfMatchingKeyUp | ( | int | *index* | ) | const | | noexcept |

Returns the time of the note-up that matches the note-on at this index.

If the event at this index isn't a note-on, it'll just return 0.

See also
:   [MidiMessageSequence::MidiEventHolder::noteOffObject](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html#a843c6935ed66aa4d917a42e2da5c44b5 "The matching note-off event (if this is a note-on event).")

References [getTimeOfMatchingKeyUp()](#a2e59061eb485d37d705686762eacd640).

Referenced by [getTimeOfMatchingKeyUp()](#a2e59061eb485d37d705686762eacd640).

## [◆](#a5a273ab3e69c11622528d3a4a46914e3)getIndexOfMatchingKeyUp()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::MidiMessageSequence::getIndexOfMatchingKeyUp | ( | int | *index* | ) | const | | noexcept |

Returns the index of the note-up that matches the note-on at this index.

If the event at this index isn't a note-on, it'll just return -1.

See also
:   [MidiMessageSequence::MidiEventHolder::noteOffObject](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html#a843c6935ed66aa4d917a42e2da5c44b5 "The matching note-off event (if this is a note-on event).")

References [getIndexOfMatchingKeyUp()](#a5a273ab3e69c11622528d3a4a46914e3).

Referenced by [getIndexOfMatchingKeyUp()](#a5a273ab3e69c11622528d3a4a46914e3).

## [◆](#a41595f83a4be2de82cab84e855430d55)getIndexOf()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::MidiMessageSequence::getIndexOf | ( | const [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \* | *event* | ) | const | | noexcept |

Returns the index of an event.

References [getIndexOf()](#a41595f83a4be2de82cab84e855430d55).

Referenced by [getIndexOf()](#a41595f83a4be2de82cab84e855430d55).

## [◆](#abb01a89d86a5231ff84843d56b8cea87)getNextIndexAtTime()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::MidiMessageSequence::getNextIndexAtTime | ( | double | *timeStamp* | ) | const | | noexcept |

Returns the index of the first event on or after the given timestamp.

If the time is beyond the end of the sequence, this will return the number of events.

References [getNextIndexAtTime()](#abb01a89d86a5231ff84843d56b8cea87).

Referenced by [getNextIndexAtTime()](#abb01a89d86a5231ff84843d56b8cea87).

## [◆](#a9b764e6e4923cae9d614edd1f763a9d4)getStartTime()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::MidiMessageSequence::getStartTime | ( |  | ) | const | | noexcept |

Returns the timestamp of the first event in the sequence.

See also
:   [getEndTime](#aa4f04e575d5c478c77f2167f3376d99c "Returns the timestamp of the last event in the sequence.")

References [getStartTime()](#a9b764e6e4923cae9d614edd1f763a9d4).

Referenced by [getStartTime()](#a9b764e6e4923cae9d614edd1f763a9d4).

## [◆](#aa4f04e575d5c478c77f2167f3376d99c)getEndTime()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::MidiMessageSequence::getEndTime | ( |  | ) | const | | noexcept |

Returns the timestamp of the last event in the sequence.

See also
:   [getStartTime](#a9b764e6e4923cae9d614edd1f763a9d4 "Returns the timestamp of the first event in the sequence.")

References [getEndTime()](#aa4f04e575d5c478c77f2167f3376d99c).

Referenced by [getEndTime()](#aa4f04e575d5c478c77f2167f3376d99c).

## [◆](#a099c6ba235817e0ab9ff990d8db5de65)getEventTime()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | double juce::MidiMessageSequence::getEventTime | ( | int | *index* | ) | const | | noexcept |

Returns the timestamp of the event at a given index.

If the index is out-of-range, this will return 0.0

References [getEventTime()](#a099c6ba235817e0ab9ff990d8db5de65).

Referenced by [getEventTime()](#a099c6ba235817e0ab9ff990d8db5de65).

## [◆](#a870d619c82423d5070d4e99c14f6a41c)addEvent() [1/2]

|  |  |  |  |
| --- | --- | --- | --- |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \* juce::MidiMessageSequence::addEvent | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & | *newMessage*, |
|  |  | double | *timeAdjustment* = 0 ) |

Inserts a midi message into the sequence.

The index at which the new message gets inserted will depend on its timestamp, because the sequence is kept sorted.

Remember to call [updateMatchedPairs()](#a42c636f2d5706e772503f52b348808c0 "Makes sure all the note-on and note-off pairs are up-to-date.") after adding note-on events.

Parameters
:   |  |  |
    | --- | --- |
    | newMessage | the new message to add (an internal copy will be made) |
    | timeAdjustment | an optional value to add to the timestamp of the message that will be inserted |

See also
:   [updateMatchedPairs](#a42c636f2d5706e772503f52b348808c0 "Makes sure all the note-on and note-off pairs are up-to-date.")

References [addEvent()](#a870d619c82423d5070d4e99c14f6a41c).

Referenced by [addEvent()](#a870d619c82423d5070d4e99c14f6a41c), [addEvent()](#a71ebfade0b8382f46cf001a2c8c2b7bd), and [MidiFile](#a8087bdf74a689fc1cfde5ca6b6482a41).

## [◆](#a71ebfade0b8382f46cf001a2c8c2b7bd)addEvent() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html) \* juce::MidiMessageSequence::addEvent | ( | [MidiMessage](classjuce_1_1MidiMessage.html) && | *newMessage*, |
|  |  | double | *timeAdjustment* = 0 ) |

Inserts a midi message into the sequence.

The index at which the new message gets inserted will depend on its timestamp, because the sequence is kept sorted.

Remember to call [updateMatchedPairs()](#a42c636f2d5706e772503f52b348808c0 "Makes sure all the note-on and note-off pairs are up-to-date.") after adding note-on events.

Parameters
:   |  |  |
    | --- | --- |
    | newMessage | the new message to add (an internal copy will be made) |
    | timeAdjustment | an optional value to add to the timestamp of the message that will be inserted |

See also
:   [updateMatchedPairs](#a42c636f2d5706e772503f52b348808c0 "Makes sure all the note-on and note-off pairs are up-to-date.")

References [addEvent()](#a870d619c82423d5070d4e99c14f6a41c).

## [◆](#a9d1709f7b21dab30a3b06dbdcbc8f4da)deleteEvent()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiMessageSequence::deleteEvent | ( | int | *index*, |
|  |  | bool | *deleteMatchingNoteUp* ) |

Deletes one of the events in the sequence.

Remember to call [updateMatchedPairs()](#a42c636f2d5706e772503f52b348808c0 "Makes sure all the note-on and note-off pairs are up-to-date.") after removing events.

Parameters
:   |  |  |
    | --- | --- |
    | index | the index of the event to delete |
    | deleteMatchingNoteUp | whether to also remove the matching note-off if the event you're removing is a note-on |

References [deleteEvent()](#a9d1709f7b21dab30a3b06dbdcbc8f4da).

Referenced by [deleteEvent()](#a9d1709f7b21dab30a3b06dbdcbc8f4da).

## [◆](#acfbfcf0940a50bc4cd33c06b912cb3f3)addSequence() [1/2]

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiMessageSequence::addSequence | ( | const [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & | *other*, |
|  |  | double | *timeAdjustmentDelta*, |
|  |  | double | *firstAllowableDestTime*, |
|  |  | double | *endOfAllowableDestTimes* ) |

Merges another sequence into this one.

Remember to call [updateMatchedPairs()](#a42c636f2d5706e772503f52b348808c0 "Makes sure all the note-on and note-off pairs are up-to-date.") after using this method.

Parameters
:   |  |  |
    | --- | --- |
    | other | the sequence to add from |
    | timeAdjustmentDelta | an amount to add to the timestamps of the midi events as they are read from the other sequence |
    | firstAllowableDestTime | events will not be added if their time is earlier than this time. (This is after their time has been adjusted by the timeAdjustmentDelta) |
    | endOfAllowableDestTimes | events will not be added if their time is equal to or greater than this time. (This is after their time has been adjusted by the timeAdjustmentDelta) |

References [addSequence()](#acfbfcf0940a50bc4cd33c06b912cb3f3), and [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8).

Referenced by [addSequence()](#a68d242c6938afaed0c9110668dd60c58), and [addSequence()](#acfbfcf0940a50bc4cd33c06b912cb3f3).

## [◆](#a68d242c6938afaed0c9110668dd60c58)addSequence() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiMessageSequence::addSequence | ( | const [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & | *other*, |
|  |  | double | *timeAdjustmentDelta* ) |

Merges another sequence into this one.

Remember to call [updateMatchedPairs()](#a42c636f2d5706e772503f52b348808c0 "Makes sure all the note-on and note-off pairs are up-to-date.") after using this method.

Parameters
:   |  |  |
    | --- | --- |
    | other | the sequence to add from |
    | timeAdjustmentDelta | an amount to add to the timestamps of the midi events as they are read from the other sequence |

References [addSequence()](#acfbfcf0940a50bc4cd33c06b912cb3f3), and [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8).

## [◆](#a42c636f2d5706e772503f52b348808c0)updateMatchedPairs()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MidiMessageSequence::updateMatchedPairs | ( |  | ) |  | | noexcept |

Makes sure all the note-on and note-off pairs are up-to-date.

Call this after re-ordering messages or deleting/adding messages, and it will scan the list and make sure all the note-offs in the [MidiEventHolder](classjuce_1_1MidiMessageSequence_1_1MidiEventHolder.html "Structure used to hold midi events in the sequence.") structures are pointing at the correct ones.

References [updateMatchedPairs()](#a42c636f2d5706e772503f52b348808c0).

Referenced by [updateMatchedPairs()](#a42c636f2d5706e772503f52b348808c0).

## [◆](#a943c8842e793275b206551d37d8c2ca0)sort()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MidiMessageSequence::sort | ( |  | ) |  | | noexcept |

Forces a sort of the sequence.

You may need to call this if you've manually modified the timestamps of some events such that the overall order now needs updating.

References [sort()](#a943c8842e793275b206551d37d8c2ca0).

Referenced by [sort()](#a943c8842e793275b206551d37d8c2ca0).

## [◆](#a05c5cab49af590ae186fbc67f04c53e5)extractMidiChannelMessages()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiMessageSequence::extractMidiChannelMessages | ( | int | *channelNumberToExtract*, |
|  |  | [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & | *destSequence*, |
|  |  | bool | *alsoIncludeMetaEvents* ) const |

Copies all the messages for a particular midi channel to another sequence.

Parameters
:   |  |  |
    | --- | --- |
    | channelNumberToExtract | the midi channel to look for, in the range 1 to 16 |
    | destSequence | the sequence that the chosen events should be copied to |
    | alsoIncludeMetaEvents | if true, any meta-events (which don't apply to a specific channel) will also be copied across. |

See also
:   [extractSysExMessages](#af6384e278b4c8152259eb75b2759b3d6 "Copies all midi sys-ex messages to another sequence.")

References [extractMidiChannelMessages()](#a05c5cab49af590ae186fbc67f04c53e5), and [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8).

Referenced by [extractMidiChannelMessages()](#a05c5cab49af590ae186fbc67f04c53e5).

## [◆](#af6384e278b4c8152259eb75b2759b3d6)extractSysExMessages()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiMessageSequence::extractSysExMessages | ( | [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & | *destSequence* | ) | const |

Copies all midi sys-ex messages to another sequence.

Parameters
:   |  |  |
    | --- | --- |
    | destSequence | this is the sequence to which any sys-exes in this sequence will be added |

See also
:   [extractMidiChannelMessages](#a05c5cab49af590ae186fbc67f04c53e5 "Copies all the messages for a particular midi channel to another sequence.")

References [extractSysExMessages()](#af6384e278b4c8152259eb75b2759b3d6), and [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8).

Referenced by [extractSysExMessages()](#af6384e278b4c8152259eb75b2759b3d6).

## [◆](#a9143b613696f40f5e802e4bddc85759d)deleteMidiChannelMessages()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiMessageSequence::deleteMidiChannelMessages | ( | int | *channelNumberToRemove* | ) |  |

Removes any messages in this sequence that have a specific midi channel.

Parameters
:   |  |  |
    | --- | --- |
    | channelNumberToRemove | the midi channel to look for, in the range 1 to 16 |

References [deleteMidiChannelMessages()](#a9143b613696f40f5e802e4bddc85759d).

Referenced by [deleteMidiChannelMessages()](#a9143b613696f40f5e802e4bddc85759d).

## [◆](#a0ad1d858df5e7d68ec8fba933ab05e3f)deleteSysExMessages()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MidiMessageSequence::deleteSysExMessages | ( |  | ) |  |

Removes any sys-ex messages from this sequence.

References [deleteSysExMessages()](#a0ad1d858df5e7d68ec8fba933ab05e3f).

Referenced by [deleteSysExMessages()](#a0ad1d858df5e7d68ec8fba933ab05e3f).

## [◆](#a7c6a10640092916b26ee23387538da0f)addTimeToMessages()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiMessageSequence::addTimeToMessages | ( | double | *deltaTime* | ) |  | | noexcept |

Adds an offset to the timestamps of all events in the sequence.

Parameters
:   |  |  |
    | --- | --- |
    | deltaTime | the amount to add to each timestamp. |

References [addTimeToMessages()](#a7c6a10640092916b26ee23387538da0f).

Referenced by [addTimeToMessages()](#a7c6a10640092916b26ee23387538da0f).

## [◆](#a1dce4562d31aa42babb74db134124ec3)createControllerUpdatesForTime()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiMessageSequence::createControllerUpdatesForTime | ( | int | *channelNumber*, |
|  |  | double | *time*, |
|  |  | [Array](classjuce_1_1Array.html)< [MidiMessage](classjuce_1_1MidiMessage.html) > & | *resultMessages* ) |

Scans through the sequence to determine the state of any midi controllers at a given time.

This will create a sequence of midi controller changes that can be used to set all midi controllers to the state they would be in at the specified time within this sequence.

As well as controllers, it will also recreate the midi program number and pitch bend position.

This function has special handling for the "bank select" and "data entry" controllers (0x00, 0x20, 0x06, 0x26, 0x60, 0x61, 0x62, 0x63, 0x64, 0x65).

If the sequence contains multiple bank select and program change messages, only the bank select messages immediately preceding the final program change message will be kept.

All "data increment" and "data decrement" messages will be retained. Some hardware will ignore the requested increment/decrement values, so retaining all messages is the only way to ensure compatibility with all hardware.

"Parameter number" changes will be slightly condensed. Only the parameter number events immediately preceding each data entry event will be kept. The parameter number will also be set to its final value at the end of the sequence, if necessary.

Parameters
:   |  |  |
    | --- | --- |
    | channelNumber | the midi channel to look for, in the range 1 to 16. Controllers for other channels will be ignored. |
    | time | the time at which you want to find out the state - there are no explicit units for this time measurement, it's the same units as used for the timestamps of the messages |
    | resultMessages | an array to which midi controller-change messages will be added. This will be the minimum number of controller changes to recreate the state at the required time. |

References [createControllerUpdatesForTime()](#a1dce4562d31aa42babb74db134124ec3).

Referenced by [createControllerUpdatesForTime()](#a1dce4562d31aa42babb74db134124ec3).

## [◆](#a7e59099a0aa20a1cb3c18448c13cebd4)swapWith()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiMessageSequence::swapWith | ( | [MidiMessageSequence](#a19b6324b68f52400a46632bc571afca8) & |  | ) |  | | noexcept |

Swaps this sequence with another one.

References [MidiMessageSequence()](#a19b6324b68f52400a46632bc571afca8), and [swapWith()](#a7e59099a0aa20a1cb3c18448c13cebd4).

Referenced by [swapWith()](#a7e59099a0aa20a1cb3c18448c13cebd4).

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