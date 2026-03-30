- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiFile](classjuce_1_1MidiFile.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MidiFile-members.html)

juce::MidiFile Class Reference

## Detailed Description

Reads/writes standard midi format files.

To read a midi file, create a [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.") object and call its [readFrom()](#a943c5fba6233961f7d9eea5cf9da63be "Reads a midi file format stream.") method. You can then get the individual midi tracks from it using the [getTrack()](#ac8d26f1b81f9e5bdd21361f89e9ee4ca "Returns a pointer to one of the tracks in the file.") method.

To write a file, create a [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.") object, add some [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html "A sequence of timestamped midi messages.") objects to it using the [addTrack()](#a227e2edcdb92091495de8b545c054f08 "Adds a midi track to the file.") method, and then call its [writeTo()](#aee9dcc166feea5a8d6e2b40d66189ce8 "Writes the midi tracks as a standard midi file.") method to stream it out.

See also
:   [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html "A sequence of timestamped midi messages.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiFile.h](juce__MidiFile_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) () |
|  | Creates an empty [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.") object. |
|  | [MidiFile](#a104aede5d05d2b7acbdee14058148dda) (const MidiFile &) |
|  | Creates a copy of another [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files."). |
| [MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) & | [operator=](#a96f07df3c0fd480865b101de83ae1633) (const [MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) &) |
|  | Copies from another [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.") object. |
|  | [MidiFile](#a4c53cda8e3e9cb4a6ba3288d4bcc58c3) (MidiFile &&) |
|  | Creates a copy of another [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files."). |
| [MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) & | [operator=](#ad37e9712ac46d9cca04c31f32b0b8b20) ([MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) &&) |
|  | Copies from another [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.") object. |
| int | [getNumTracks](#a32a43362581f9e9059d2064e2dcc6c4c) () const noexcept |
|  | Returns the number of tracks in the file. |
| const [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) \* | [getTrack](#ac8d26f1b81f9e5bdd21361f89e9ee4ca) (int index) const noexcept |
|  | Returns a pointer to one of the tracks in the file. |
| void | [addTrack](#a227e2edcdb92091495de8b545c054f08) (const [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) &trackSequence) |
|  | Adds a midi track to the file. |
| void | [clear](#abcd73aaf5265a152ce27da1a10e32433) () |
|  | Removes all midi tracks from the file. |
| short | [getTimeFormat](#a53785ff4de6301879360a7d06ed01439) () const noexcept |
|  | Returns the raw time format code that will be written to a stream. |
| void | [setTicksPerQuarterNote](#a268f311766c447c23b50c964daf25207) (int ticksPerQuarterNote) noexcept |
|  | Sets the time format to use when this file is written to a stream. |
| void | [setSmpteTimeFormat](#a68bcc521fcc580f2956158c1d9609588) (int framesPerSecond, int subframeResolution) noexcept |
|  | Sets the time format to use when this file is written to a stream. |
| void | [findAllTempoEvents](#ab15cde3d9424503e9ba875d7f367b297) ([MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) &tempoChangeEvents) const |
|  | Makes a list of all the tempo-change meta-events from all tracks in the midi file. |
| void | [findAllTimeSigEvents](#aafaf65e44addd00fdc4f5dcfc3cc42b6) ([MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) &timeSigEvents) const |
|  | Makes a list of all the time-signature meta-events from all tracks in the midi file. |
| void | [findAllKeySigEvents](#aafe6d1bab3d7de5227cc6163210db3d3) ([MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) &keySigEvents) const |
|  | Makes a list of all the key-signature meta-events from all tracks in the midi file. |
| double | [getLastTimestamp](#a86ca8799fbc575f68ea10b26f974e0f1) () const |
|  | Returns the latest timestamp in any of the tracks. |
| bool | [readFrom](#a943c5fba6233961f7d9eea5cf9da63be) ([InputStream](classjuce_1_1InputStream.html) &sourceStream, bool createMatchingNoteOffs=true, int \*midiFileType=nullptr) |
|  | Reads a midi file format stream. |
| bool | [writeTo](#aee9dcc166feea5a8d6e2b40d66189ce8) ([OutputStream](classjuce_1_1OutputStream.html) &destStream, int midiFileType=1) const |
|  | Writes the midi tracks as a standard midi file. |
| void | [convertTimestampTicksToSeconds](#a10758042527b3ce6454e499d1f182c27) () |
|  | Converts the timestamp of all the midi events from midi ticks to seconds. |

## Constructors and Destructors

## [◆](#aaccdf3403843ce42bd9c54faeaed8232)MidiFile() [1/3]

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::MidiFile::MidiFile | ( |  | ) |  |

Creates an empty [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.") object.

Referenced by [convertTimestampTicksToSeconds()](#a10758042527b3ce6454e499d1f182c27), [MidiFile()](#a104aede5d05d2b7acbdee14058148dda), [MidiFile()](#a4c53cda8e3e9cb4a6ba3288d4bcc58c3), [operator=()](#a96f07df3c0fd480865b101de83ae1633), and [operator=()](#ad37e9712ac46d9cca04c31f32b0b8b20).

## [◆](#a104aede5d05d2b7acbdee14058148dda)MidiFile() [2/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MidiFile::MidiFile | ( | const MidiFile & |  | ) |  |

Creates a copy of another [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.").

References [MidiFile()](#aaccdf3403843ce42bd9c54faeaed8232).

## [◆](#a4c53cda8e3e9cb4a6ba3288d4bcc58c3)MidiFile() [3/3]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MidiFile::MidiFile | ( | MidiFile && |  | ) |  |

Creates a copy of another [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.").

References [MidiFile()](#aaccdf3403843ce42bd9c54faeaed8232).

## Member Functions

## [◆](#a96f07df3c0fd480865b101de83ae1633)operator=() [1/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) & juce::MidiFile::operator= | ( | const [MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) & |  | ) |  |

Copies from another [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.") object.

References [MidiFile()](#aaccdf3403843ce42bd9c54faeaed8232).

## [◆](#ad37e9712ac46d9cca04c31f32b0b8b20)operator=() [2/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) & juce::MidiFile::operator= | ( | [MidiFile](#aaccdf3403843ce42bd9c54faeaed8232) && |  | ) |  |

Copies from another [MidiFile](classjuce_1_1MidiFile.html "Reads/writes standard midi format files.") object.

References [MidiFile()](#aaccdf3403843ce42bd9c54faeaed8232).

## [◆](#a32a43362581f9e9059d2064e2dcc6c4c)getNumTracks()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiFile::getNumTracks | ( |  | ) | const | | noexcept |

Returns the number of tracks in the file.

See also
:   [getTrack](#ac8d26f1b81f9e5bdd21361f89e9ee4ca "Returns a pointer to one of the tracks in the file."), [addTrack](#a227e2edcdb92091495de8b545c054f08 "Adds a midi track to the file.")

## [◆](#ac8d26f1b81f9e5bdd21361f89e9ee4ca)getTrack()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | const [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) \* juce::MidiFile::getTrack | ( | int | *index* | ) | const | | noexcept |

Returns a pointer to one of the tracks in the file.

Returns
:   a pointer to the track, or nullptr if the index is out-of-range

See also
:   [getNumTracks](#a32a43362581f9e9059d2064e2dcc6c4c "Returns the number of tracks in the file."), [addTrack](#a227e2edcdb92091495de8b545c054f08 "Adds a midi track to the file.")

References [getTrack()](#ac8d26f1b81f9e5bdd21361f89e9ee4ca).

Referenced by [getTrack()](#ac8d26f1b81f9e5bdd21361f89e9ee4ca).

## [◆](#a227e2edcdb92091495de8b545c054f08)addTrack()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiFile::addTrack | ( | const [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) & | *trackSequence* | ) |  |

Adds a midi track to the file.

This will make its own internal copy of the sequence that is passed-in.

See also
:   [getNumTracks](#a32a43362581f9e9059d2064e2dcc6c4c "Returns the number of tracks in the file."), [getTrack](#ac8d26f1b81f9e5bdd21361f89e9ee4ca "Returns a pointer to one of the tracks in the file.")

References [addTrack()](#a227e2edcdb92091495de8b545c054f08).

Referenced by [addTrack()](#a227e2edcdb92091495de8b545c054f08).

## [◆](#abcd73aaf5265a152ce27da1a10e32433)clear()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MidiFile::clear | ( |  | ) |  |

Removes all midi tracks from the file.

See also
:   [getNumTracks](#a32a43362581f9e9059d2064e2dcc6c4c "Returns the number of tracks in the file.")

References [clear()](#abcd73aaf5265a152ce27da1a10e32433).

Referenced by [clear()](#abcd73aaf5265a152ce27da1a10e32433).

## [◆](#a53785ff4de6301879360a7d06ed01439)getTimeFormat()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | short juce::MidiFile::getTimeFormat | ( |  | ) | const | | noexcept |

Returns the raw time format code that will be written to a stream.

After reading a midi file, this method will return the time-format that was read from the file's header. It can be changed using the [setTicksPerQuarterNote()](#a268f311766c447c23b50c964daf25207 "Sets the time format to use when this file is written to a stream.") or [setSmpteTimeFormat()](#a68bcc521fcc580f2956158c1d9609588 "Sets the time format to use when this file is written to a stream.") methods.

If the value returned is positive, it indicates the number of midi ticks per quarter-note - see [setTicksPerQuarterNote()](#a268f311766c447c23b50c964daf25207 "Sets the time format to use when this file is written to a stream.").

It it's negative, the upper byte indicates the frames-per-second (but negative), and the lower byte is the number of ticks per frame - see [setSmpteTimeFormat()](#a68bcc521fcc580f2956158c1d9609588 "Sets the time format to use when this file is written to a stream.").

References [getTimeFormat()](#a53785ff4de6301879360a7d06ed01439).

Referenced by [getTimeFormat()](#a53785ff4de6301879360a7d06ed01439).

## [◆](#a268f311766c447c23b50c964daf25207)setTicksPerQuarterNote()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiFile::setTicksPerQuarterNote | ( | int | *ticksPerQuarterNote* | ) |  | | noexcept |

Sets the time format to use when this file is written to a stream.

If this is called, the file will be written as bars/beats using the specified resolution, rather than SMPTE absolute times, as would be used if [setSmpteTimeFormat()](#a68bcc521fcc580f2956158c1d9609588 "Sets the time format to use when this file is written to a stream.") had been called instead.

Parameters
:   |  |  |
    | --- | --- |
    | ticksPerQuarterNote | e.g. 96, 960 |

See also
:   [setSmpteTimeFormat](#a68bcc521fcc580f2956158c1d9609588 "Sets the time format to use when this file is written to a stream.")

References [setTicksPerQuarterNote()](#a268f311766c447c23b50c964daf25207).

Referenced by [setTicksPerQuarterNote()](#a268f311766c447c23b50c964daf25207).

## [◆](#a68bcc521fcc580f2956158c1d9609588)setSmpteTimeFormat()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MidiFile::setSmpteTimeFormat | ( | int | *framesPerSecond*, | |  |  | int | *subframeResolution* ) | | noexcept |

Sets the time format to use when this file is written to a stream.

If this is called, the file will be written using absolute times, rather than bars/beats as would be the case if setTicksPerBeat() had been called instead.

Parameters
:   |  |  |
    | --- | --- |
    | framesPerSecond | must be 24, 25, 29 or 30 |
    | subframeResolution | the sub-second resolution, e.g. 4 (midi time code), 8, 10, 80 (SMPTE bit resolution), or 100. For millisecond timing, setSmpteTimeFormat (25, 40) |

See also
:   setTicksPerBeat

References [setSmpteTimeFormat()](#a68bcc521fcc580f2956158c1d9609588).

Referenced by [setSmpteTimeFormat()](#a68bcc521fcc580f2956158c1d9609588).

## [◆](#ab15cde3d9424503e9ba875d7f367b297)findAllTempoEvents()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiFile::findAllTempoEvents | ( | [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) & | *tempoChangeEvents* | ) | const |

Makes a list of all the tempo-change meta-events from all tracks in the midi file.

Useful for finding the positions of all the tempo changes in a file.

Parameters
:   |  |  |
    | --- | --- |
    | tempoChangeEvents | a list to which all the events will be added |

References [findAllTempoEvents()](#ab15cde3d9424503e9ba875d7f367b297).

Referenced by [findAllTempoEvents()](#ab15cde3d9424503e9ba875d7f367b297).

## [◆](#aafaf65e44addd00fdc4f5dcfc3cc42b6)findAllTimeSigEvents()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiFile::findAllTimeSigEvents | ( | [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) & | *timeSigEvents* | ) | const |

Makes a list of all the time-signature meta-events from all tracks in the midi file.

Useful for finding the positions of all the tempo changes in a file.

Parameters
:   |  |  |
    | --- | --- |
    | timeSigEvents | a list to which all the events will be added |

References [findAllTimeSigEvents()](#aafaf65e44addd00fdc4f5dcfc3cc42b6).

Referenced by [findAllTimeSigEvents()](#aafaf65e44addd00fdc4f5dcfc3cc42b6).

## [◆](#aafe6d1bab3d7de5227cc6163210db3d3)findAllKeySigEvents()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MidiFile::findAllKeySigEvents | ( | [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) & | *keySigEvents* | ) | const |

Makes a list of all the key-signature meta-events from all tracks in the midi file.

Parameters
:   |  |  |
    | --- | --- |
    | keySigEvents | a list to which all the events will be added |

References [findAllKeySigEvents()](#aafe6d1bab3d7de5227cc6163210db3d3).

Referenced by [findAllKeySigEvents()](#aafe6d1bab3d7de5227cc6163210db3d3).

## [◆](#a86ca8799fbc575f68ea10b26f974e0f1)getLastTimestamp()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| double juce::MidiFile::getLastTimestamp | ( |  | ) | const |

Returns the latest timestamp in any of the tracks.

(Useful for finding the length of the file).

References [getLastTimestamp()](#a86ca8799fbc575f68ea10b26f974e0f1).

Referenced by [getLastTimestamp()](#a86ca8799fbc575f68ea10b26f974e0f1).

## [◆](#a943c5fba6233961f7d9eea5cf9da63be)readFrom()

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::MidiFile::readFrom | ( | [InputStream](classjuce_1_1InputStream.html) & | *sourceStream*, |
|  |  | bool | *createMatchingNoteOffs* = true, |
|  |  | int \* | *midiFileType* = nullptr ) |

Reads a midi file format stream.

After calling this, you can get the tracks that were read from the file by using the [getNumTracks()](#a32a43362581f9e9059d2064e2dcc6c4c "Returns the number of tracks in the file.") and [getTrack()](#ac8d26f1b81f9e5bdd21361f89e9ee4ca "Returns a pointer to one of the tracks in the file.") methods.

The timestamps of the midi events in the tracks will represent their positions in terms of midi ticks. To convert them to seconds, use the [convertTimestampTicksToSeconds()](#a10758042527b3ce6454e499d1f182c27 "Converts the timestamp of all the midi events from midi ticks to seconds.") method.

Parameters
:   |  |  |
    | --- | --- |
    | sourceStream | the source stream |
    | createMatchingNoteOffs | if true, any missing note-offs for previous note-ons will be automatically added at the end of the file by calling [MidiMessageSequence::updateMatchedPairs](classjuce_1_1MidiMessageSequence.html#a42c636f2d5706e772503f52b348808c0 "Makes sure all the note-on and note-off pairs are up-to-date.") on each track. |
    | midiFileType | if not nullptr, the integer at this address will be set to 0, 1, or 2 depending on the type of the midi file |

Returns
:   true if the stream was read successfully

References [readFrom()](#a943c5fba6233961f7d9eea5cf9da63be).

Referenced by [readFrom()](#a943c5fba6233961f7d9eea5cf9da63be).

## [◆](#aee9dcc166feea5a8d6e2b40d66189ce8)writeTo()

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::MidiFile::writeTo | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *destStream*, |
|  |  | int | *midiFileType* = 1 ) const |

Writes the midi tracks as a standard midi file.

The midiFileType value is written as the file's format type, which can be 0, 1 or 2 - see the midi file spec for more info about that.

Parameters
:   |  |  |
    | --- | --- |
    | destStream | the destination stream |
    | midiFileType | the type of midi file |

Returns
:   true if the operation succeeded.

References [writeTo()](#aee9dcc166feea5a8d6e2b40d66189ce8).

Referenced by [writeTo()](#aee9dcc166feea5a8d6e2b40d66189ce8).

## [◆](#a10758042527b3ce6454e499d1f182c27)convertTimestampTicksToSeconds()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MidiFile::convertTimestampTicksToSeconds | ( |  | ) |  |

Converts the timestamp of all the midi events from midi ticks to seconds.

This will use the midi time format and tempo/time signature info in the tracks to convert all the timestamps to absolute values in seconds.

References [convertTimestampTicksToSeconds()](#a10758042527b3ce6454e499d1f182c27), [JUCE\_LEAK\_DETECTOR](juce__LeakedObjectDetector_8h.html#ab3639a79598b35f2116f4572af0d93f1), and [MidiFile()](#aaccdf3403843ce42bd9c54faeaed8232).

Referenced by [convertTimestampTicksToSeconds()](#a10758042527b3ce6454e499d1f182c27).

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