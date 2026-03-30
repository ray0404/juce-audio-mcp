- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiBuffer](classjuce_1_1MidiBuffer.html)

[Public Member Functions](#pub-methods) |
[Public Attributes](#pub-attribs) |
[List of all members](classjuce_1_1MidiBuffer-members.html)

juce::MidiBuffer Class Reference

## Detailed Description

Holds a sequence of time-stamped midi events.

Analogous to the [AudioBuffer](classjuce_1_1AudioBuffer.html "A multi-channel buffer containing floating point audio samples."), this holds a set of midi events with integer time-stamps. The buffer is kept sorted in order of the time-stamps.

If you're working with a sequence of midi events that may need to be manipulated or read/written to a midi file, then [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html "A sequence of timestamped midi messages.") is probably a more appropriate container. [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events.") is designed for lower-level streams of raw midi data.

See also
:   [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiBuffer.h](juce__MidiBuffer_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiBuffer](#a9f9dbe1b9e9be1d786861f2fe177b9e8) () noexcept=default |
|  | Creates an empty [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events."). |
|  | [MidiBuffer](#acc861b77fc4d3caf8c124790e93203a7) (const [MidiMessage](classjuce_1_1MidiMessage.html) &message) noexcept |
|  | Creates a [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events.") containing a single midi message. |
| void | [clear](#ad2dcf7d6edb7860b432d247f0efcccca) () noexcept |
|  | Removes all events from the buffer. |
| void | [clear](#ade4e9d5b4ca396e94c03d3370972b77c) (int start, int numSamples) |
|  | Removes all events between two times from the buffer. |
| bool | [isEmpty](#a720c48382729df3f4a5c0cfd0ff5c7fe) () const noexcept |
|  | Returns true if the buffer is empty. |
| int | [getNumEvents](#a5380365aa8f9caf0481ea37266232114) () const noexcept |
|  | Counts the number of events in the buffer. |
| bool | [addEvent](#a90b5546575d0a35873526f0f8a8acd6d) (const [MidiMessage](classjuce_1_1MidiMessage.html) &midiMessage, int sampleNumber) |
|  | Adds an event to the buffer. |
| bool | [addEvent](#a19f4424d2324090905945cf41c288f42) (const void \*rawMidiData, int maxBytesOfMidiData, int sampleNumber) |
|  | Adds an event to the buffer from raw midi data. |
| void | [addEvents](#ad6c842cb85ef82b1c1f26379d21e3717) (const [MidiBuffer](#a9f9dbe1b9e9be1d786861f2fe177b9e8) &otherBuffer, int startSample, int numSamples, int sampleDeltaToAdd) |
|  | Adds some events from another buffer to this one. |
| int | [getFirstEventTime](#a0132459c4adc186205092bde20d6b2b0) () const noexcept |
|  | Returns the sample number of the first event in the buffer. |
| int | [getLastEventTime](#a427b8f5ed899a218de7fb1e8d2da4ed0) () const noexcept |
|  | Returns the sample number of the last event in the buffer. |
| void | [swapWith](#a88adf819e6f8d6277dff10dd7d7b2edd) ([MidiBuffer](#a9f9dbe1b9e9be1d786861f2fe177b9e8) &) noexcept |
|  | Exchanges the contents of this buffer with another one. |
| void | [ensureSize](#a522ba870516b6ab1b8e369befe3a9808) (size\_t minimumNumBytes) |
|  | Preallocates some memory for the buffer to use. |
| [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) | [begin](#af68aa9bcde4cee668573ce66c5ef4c50) () const noexcept |
|  | Get a read-only iterator pointing to the beginning of this buffer. |
| [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) | [end](#afe33bd3a03cf0da3d31b9814649dd1ad) () const noexcept |
|  | Get a read-only iterator pointing one past the end of this buffer. |
| [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) | [cbegin](#a631dd46c912eea4c4912ce72dff04477) () const noexcept |
|  | Get a read-only iterator pointing to the beginning of this buffer. |
| [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) | [cend](#a6d3c8a525f44136dbd79bae14d45066c) () const noexcept |
|  | Get a read-only iterator pointing one past the end of this buffer. |
| [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) | [findNextSamplePosition](#a679b867ff803857f5157131df2ead5cf) (int samplePosition) const noexcept |
|  | Get an iterator pointing to the first event with a timestamp greater-than or equal-to samplePosition. |

|  |  |
| --- | --- |
| Public Attributes | |
| [Array](classjuce_1_1Array.html)< [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) > | [data](#ae0467191657f0d393cb915ca88ba1944) |
|  | The raw data holding this buffer. |

## Constructors and Destructors

## [◆](#a9f9dbe1b9e9be1d786861f2fe177b9e8)MidiBuffer() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MidiBuffer::MidiBuffer | ( |  | ) |  | | defaultnoexcept |

Creates an empty [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events.").

Referenced by [addEvents()](#ad6c842cb85ef82b1c1f26379d21e3717), [findNextSamplePosition()](#a679b867ff803857f5157131df2ead5cf), [MidiBuffer()](#acc861b77fc4d3caf8c124790e93203a7), and [swapWith()](#a88adf819e6f8d6277dff10dd7d7b2edd).

## [◆](#acc861b77fc4d3caf8c124790e93203a7)MidiBuffer() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::MidiBuffer::MidiBuffer | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & | *message* | ) |  | | explicitnoexcept |

Creates a [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events.") containing a single midi message.

References [MidiBuffer()](#a9f9dbe1b9e9be1d786861f2fe177b9e8).

## Member Functions

## [◆](#ad2dcf7d6edb7860b432d247f0efcccca)clear() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MidiBuffer::clear | ( |  | ) |  | | noexcept |

Removes all events from the buffer.

References [clear()](#ad2dcf7d6edb7860b432d247f0efcccca).

Referenced by [clear()](#ad2dcf7d6edb7860b432d247f0efcccca), and [clear()](#ade4e9d5b4ca396e94c03d3370972b77c).

## [◆](#ade4e9d5b4ca396e94c03d3370972b77c)clear() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiBuffer::clear | ( | int | *start*, |
|  |  | int | *numSamples* ) |

Removes all events between two times from the buffer.

All events for which (start <= event position < start + numSamples) will be removed.

References [clear()](#ad2dcf7d6edb7860b432d247f0efcccca).

## [◆](#a720c48382729df3f4a5c0cfd0ff5c7fe)isEmpty()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiBuffer::isEmpty | ( |  | ) | const | | noexcept |

Returns true if the buffer is empty.

To actually retrieve the events, use a [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html "An iterator to move over contiguous raw MIDI data, which Allows iterating over a MidiBuffer using C++...") object

References [isEmpty()](#a720c48382729df3f4a5c0cfd0ff5c7fe).

Referenced by [isEmpty()](#a720c48382729df3f4a5c0cfd0ff5c7fe).

## [◆](#a5380365aa8f9caf0481ea37266232114)getNumEvents()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiBuffer::getNumEvents | ( |  | ) | const | | noexcept |

Counts the number of events in the buffer.

This is actually quite a slow operation, as it has to iterate through all the events, so you might prefer to call [isEmpty()](#a720c48382729df3f4a5c0cfd0ff5c7fe "Returns true if the buffer is empty.") if that's all you need to know.

References [getNumEvents()](#a5380365aa8f9caf0481ea37266232114).

Referenced by [getNumEvents()](#a5380365aa8f9caf0481ea37266232114).

## [◆](#a90b5546575d0a35873526f0f8a8acd6d)addEvent() [1/2]

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::MidiBuffer::addEvent | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & | *midiMessage*, |
|  |  | int | *sampleNumber* ) |

Adds an event to the buffer.

The sample number will be used to determine the position of the event in the buffer, which is always kept sorted. The [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message.")'s timestamp is ignored.

If an event is added whose sample position is the same as one or more events already in the buffer, the new event will be placed after the existing ones.

To retrieve events, use a [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html "An iterator to move over contiguous raw MIDI data, which Allows iterating over a MidiBuffer using C++...") object.

Returns true on success, or false on failure.

References [addEvent()](#a90b5546575d0a35873526f0f8a8acd6d).

Referenced by [addEvent()](#a90b5546575d0a35873526f0f8a8acd6d), [addEvent()](#a19f4424d2324090905945cf41c288f42), and [juce::VSTMidiEventList::addEventsToMidiBuffer()](classjuce_1_1VSTMidiEventList.html#af266ef37721b28c9a18d62a54cc18b4b).

## [◆](#a19f4424d2324090905945cf41c288f42)addEvent() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::MidiBuffer::addEvent | ( | const void \* | *rawMidiData*, |
|  |  | int | *maxBytesOfMidiData*, |
|  |  | int | *sampleNumber* ) |

Adds an event to the buffer from raw midi data.

The sample number will be used to determine the position of the event in the buffer, which is always kept sorted.

If an event is added whose sample position is the same as one or more events already in the buffer, the new event will be placed after the existing ones.

The event data will be inspected to calculate the number of bytes in length that the midi event really takes up, so maxBytesOfMidiData may be longer than the data that actually gets stored. E.g. if you pass in a note-on and a length of 4 bytes, it'll actually only store 3 bytes. If the midi data is invalid, it might not add an event at all.

To retrieve events, use a [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html "An iterator to move over contiguous raw MIDI data, which Allows iterating over a MidiBuffer using C++...") object.

Returns true on success, or false on failure.

References [addEvent()](#a90b5546575d0a35873526f0f8a8acd6d).

## [◆](#ad6c842cb85ef82b1c1f26379d21e3717)addEvents()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MidiBuffer::addEvents | ( | const [MidiBuffer](#a9f9dbe1b9e9be1d786861f2fe177b9e8) & | *otherBuffer*, |
|  |  | int | *startSample*, |
|  |  | int | *numSamples*, |
|  |  | int | *sampleDeltaToAdd* ) |

Adds some events from another buffer to this one.

Parameters
:   |  |  |
    | --- | --- |
    | otherBuffer | the buffer containing the events you want to add |
    | startSample | the lowest sample number in the source buffer for which events should be added. Any source events whose timestamp is less than this will be ignored |
    | numSamples | the valid range of samples from the source buffer for which events should be added - i.e. events in the source buffer whose timestamp is greater than or equal to (startSample + numSamples) will be ignored. If this value is less than 0, all events after startSample will be taken. |
    | sampleDeltaToAdd | a value which will be added to the source timestamps of the events that are added to this buffer |

References [addEvents()](#ad6c842cb85ef82b1c1f26379d21e3717), and [MidiBuffer()](#a9f9dbe1b9e9be1d786861f2fe177b9e8).

Referenced by [addEvents()](#ad6c842cb85ef82b1c1f26379d21e3717).

## [◆](#a0132459c4adc186205092bde20d6b2b0)getFirstEventTime()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiBuffer::getFirstEventTime | ( |  | ) | const | | noexcept |

Returns the sample number of the first event in the buffer.

If the buffer's empty, this will just return 0.

References [getFirstEventTime()](#a0132459c4adc186205092bde20d6b2b0).

Referenced by [getFirstEventTime()](#a0132459c4adc186205092bde20d6b2b0).

## [◆](#a427b8f5ed899a218de7fb1e8d2da4ed0)getLastEventTime()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiBuffer::getLastEventTime | ( |  | ) | const | | noexcept |

Returns the sample number of the last event in the buffer.

If the buffer's empty, this will just return 0.

References [getLastEventTime()](#a427b8f5ed899a218de7fb1e8d2da4ed0).

Referenced by [getLastEventTime()](#a427b8f5ed899a218de7fb1e8d2da4ed0).

## [◆](#a88adf819e6f8d6277dff10dd7d7b2edd)swapWith()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiBuffer::swapWith | ( | [MidiBuffer](#a9f9dbe1b9e9be1d786861f2fe177b9e8) & |  | ) |  | | noexcept |

Exchanges the contents of this buffer with another one.

This is a quick operation, because no memory allocating or copying is done, it just swaps the internal state of the two buffers.

References [MidiBuffer()](#a9f9dbe1b9e9be1d786861f2fe177b9e8), and [swapWith()](#a88adf819e6f8d6277dff10dd7d7b2edd).

Referenced by [swapWith()](#a88adf819e6f8d6277dff10dd7d7b2edd).

## [◆](#a522ba870516b6ab1b8e369befe3a9808)ensureSize()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiBuffer::ensureSize | ( | size\_t | *minimumNumBytes* | ) |  |

Preallocates some memory for the buffer to use.

This helps to avoid needing to reallocate space when the buffer has messages added to it.

References [ensureSize()](#a522ba870516b6ab1b8e369befe3a9808).

Referenced by [ensureSize()](#a522ba870516b6ab1b8e369befe3a9808).

## [◆](#af68aa9bcde4cee668573ce66c5ef4c50)begin()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) juce::MidiBuffer::begin | ( |  | ) | const | | inlinenoexcept |

Get a read-only iterator pointing to the beginning of this buffer.

References [begin()](#af68aa9bcde4cee668573ce66c5ef4c50), and [cbegin()](#a631dd46c912eea4c4912ce72dff04477).

Referenced by [begin()](#af68aa9bcde4cee668573ce66c5ef4c50).

## [◆](#afe33bd3a03cf0da3d31b9814649dd1ad)end()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) juce::MidiBuffer::end | ( |  | ) | const | | inlinenoexcept |

Get a read-only iterator pointing one past the end of this buffer.

References [cend()](#a6d3c8a525f44136dbd79bae14d45066c).

## [◆](#a631dd46c912eea4c4912ce72dff04477)cbegin()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) juce::MidiBuffer::cbegin | ( |  | ) | const | | inlinenoexcept |

Get a read-only iterator pointing to the beginning of this buffer.

References [data](#ae0467191657f0d393cb915ca88ba1944).

Referenced by [begin()](#af68aa9bcde4cee668573ce66c5ef4c50).

## [◆](#a6d3c8a525f44136dbd79bae14d45066c)cend()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) juce::MidiBuffer::cend | ( |  | ) | const | | inlinenoexcept |

Get a read-only iterator pointing one past the end of this buffer.

References [data](#ae0467191657f0d393cb915ca88ba1944).

Referenced by [end()](#afe33bd3a03cf0da3d31b9814649dd1ad).

## [◆](#a679b867ff803857f5157131df2ead5cf)findNextSamplePosition()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) juce::MidiBuffer::findNextSamplePosition | ( | int | *samplePosition* | ) | const | | noexcept |

Get an iterator pointing to the first event with a timestamp greater-than or equal-to samplePosition.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [MidiBuffer()](#a9f9dbe1b9e9be1d786861f2fe177b9e8).

## Member Data Documentation

## [◆](#ae0467191657f0d393cb915ca88ba1944)data

|  |
| --- |
| [Array](classjuce_1_1Array.html)<[uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789)> juce::MidiBuffer::data |

The raw data holding this buffer.

Obviously access to this data is provided at your own risk. Its internal format could change in future, so don't write code that relies on it!

Referenced by [cbegin()](#a631dd46c912eea4c4912ce72dff04477), and [cend()](#a6d3c8a525f44136dbd79bae14d45066c).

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