- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPEChannelAssigner](classjuce_1_1MPEChannelAssigner.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MPEChannelAssigner-members.html)

juce::MPEChannelAssigner Class Reference

## Detailed Description

This class handles the assignment of new MIDI notes to member channels of an active MPE zone.

To use it, create an instance passing in the MPE zone that it should operate on and then call use the [findMidiChannelForNewNote()](#aed63e3a5b1d9d0d8ffb41c1f597d5b09 "This method will use a set of rules recommended in the MPE specification to determine which member ch...") method for all note-on messages and the [noteOff()](#af911127362d352dc2a6b7571ce0526d7 "You must call this method for all note-offs that you receive so that this class can keep track of the...") method for all note-off messages.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPEUtils.h](juce__MPEUtils_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPEChannelAssigner](#ad54c889470211422f6a053ddf68cb3bb) (MPEZoneLayout::Zone zoneToUse) |
|  | Constructor. |
|  | [MPEChannelAssigner](#a0546e9c347dfaef8a8b89f19bb9c5870) ([Range](classjuce_1_1Range.html)< int > channelRange=[Range](classjuce_1_1Range.html)< int >(1, 17)) |
|  | Legacy mode constructor. |
| int | [findMidiChannelForNewNote](#aed63e3a5b1d9d0d8ffb41c1f597d5b09) (int noteNumber) noexcept |
|  | This method will use a set of rules recommended in the MPE specification to determine which member channel the specified MIDI note should be assigned to and will return this channel number. |
| int | [findMidiChannelForExistingNote](#ab36fae355cc426f1e0e8e412cef7e922) (int initialNoteOnNumber) noexcept |
|  | If a note has been added using [findMidiChannelForNewNote()](#aed63e3a5b1d9d0d8ffb41c1f597d5b09 "This method will use a set of rules recommended in the MPE specification to determine which member ch...") this will return the channel to which it was assigned, otherwise it will return -1. |
| void | [noteOff](#af911127362d352dc2a6b7571ce0526d7) (int noteNumber, int midiChannel=-1) |
|  | You must call this method for all note-offs that you receive so that this class can keep track of the currently playing notes internally. |
| void | [allNotesOff](#afbfeacc20013bb572638f409b2f92dfa) () |
|  | Call this to clear all currently playing notes. |

## Constructors and Destructors

## [◆](#ad54c889470211422f6a053ddf68cb3bb)MPEChannelAssigner() [1/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MPEChannelAssigner::MPEChannelAssigner | ( | MPEZoneLayout::Zone | *zoneToUse* | ) |  |

Constructor.

This will assign channels within the range of the specified MPE zone.

## [◆](#a0546e9c347dfaef8a8b89f19bb9c5870)MPEChannelAssigner() [2/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MPEChannelAssigner::MPEChannelAssigner | ( | [Range](classjuce_1_1Range.html)< int > | *channelRange* = [Range](classjuce_1_1Range.html)< int >(1, 17) | ) |  |

Legacy mode constructor.

This will assign channels within the specified range.

## Member Functions

## [◆](#aed63e3a5b1d9d0d8ffb41c1f597d5b09)findMidiChannelForNewNote()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::MPEChannelAssigner::findMidiChannelForNewNote | ( | int | *noteNumber* | ) |  | | noexcept |

This method will use a set of rules recommended in the MPE specification to determine which member channel the specified MIDI note should be assigned to and will return this channel number.

The rules have the following precedence:

- find a free channel on which the last note played was the same as the one specified
- find the next free channel in round-robin assignment
- find the channel number that is currently playing the closest note (but not the same)

Parameters
:   |  |  |
    | --- | --- |
    | noteNumber | the MIDI note number to be assigned to a channel |

Returns
:   the zone's member channel that this note should be assigned to

## [◆](#ab36fae355cc426f1e0e8e412cef7e922)findMidiChannelForExistingNote()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::MPEChannelAssigner::findMidiChannelForExistingNote | ( | int | *initialNoteOnNumber* | ) |  | | noexcept |

If a note has been added using [findMidiChannelForNewNote()](#aed63e3a5b1d9d0d8ffb41c1f597d5b09 "This method will use a set of rules recommended in the MPE specification to determine which member ch...") this will return the channel to which it was assigned, otherwise it will return -1.

## [◆](#af911127362d352dc2a6b7571ce0526d7)noteOff()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MPEChannelAssigner::noteOff | ( | int | *noteNumber*, |
|  |  | int | *midiChannel* = -1 ) |

You must call this method for all note-offs that you receive so that this class can keep track of the currently playing notes internally.

You can specify the channel number the note off happened on. If you don't, it will look through all channels to find the registered midi note matching the given note number.

## [◆](#afbfeacc20013bb572638f409b2f92dfa)allNotesOff()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MPEChannelAssigner::allNotesOff | ( |  | ) |  |

Call this to clear all currently playing notes.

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