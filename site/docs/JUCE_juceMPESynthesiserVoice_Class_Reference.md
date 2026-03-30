- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html)

[Public Member Functions](#pub-methods) |
[Public Attributes](#pub-attribs) |
[Protected Member Functions](#pro-methods) |
[Protected Attributes](#pro-attribs) |
[List of all members](classjuce_1_1MPESynthesiserVoice-members.html)

juce::MPESynthesiserVoice Class Referenceabstract

## Detailed Description

Represents an MPE voice that an [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") can use to play a sound.

A voice plays a single sound at a time, and a synthesiser holds an array of voices so that it can play polyphonically.

See also
:   [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds."), [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPESynthesiserVoice.h](juce__MPESynthesiserVoice_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPESynthesiserVoice](#a7b12eac94d670ecd16640b3b3e05c18f) () |
|  | Constructor. |
| virtual | [~MPESynthesiserVoice](#a1a89335c420783d40b8ee3e1a05999b4) () |
|  | Destructor. |
| [MPENote](structjuce_1_1MPENote.html) | [getCurrentlyPlayingNote](#a26a878548e690af8263bad336b67bfa6) () const noexcept |
|  | Returns the [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") that this voice is currently playing. |
| bool | [isCurrentlyPlayingNote](#aa177004a969556d05bc4d1c63943a60e) ([MPENote](structjuce_1_1MPENote.html) note) const noexcept |
|  | Returns true if the voice is currently playing the given [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") (as identified by the note's initial note number and MIDI channel). |
| virtual bool | [isActive](#ac98faa75d8b0d3ba0ae773c9acd91d78) () const |
|  | Returns true if this voice is currently busy playing a sound. |
| bool | [isPlayingButReleased](#aeda7d897db5c126b90aceb9b28055d1d) () const noexcept |
|  | Returns true if a voice is sounding in its release phase. |
| virtual void | [noteStarted](#a2f3cbd960ffdc12bbb6597ae882bba6d) ()=0 |
|  | Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that a new note has started on it. |
| virtual void | [noteStopped](#aa0ddb5ab76042c15ecca5dbc7983af92) (bool allowTailOff)=0 |
|  | Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has stopped. |
| virtual void | [notePressureChanged](#ab9d7579834ae9e54bed45a34725b5715) ()=0 |
|  | Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has changed its pressure value. |
| virtual void | [notePitchbendChanged](#aaf84699b76b59d10c2fc634577bb047e) ()=0 |
|  | Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has changed its pitchbend value. |
| virtual void | [noteTimbreChanged](#a13ca485c9bba0d698c2cc70d77960003) ()=0 |
|  | Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has changed its timbre value. |
| virtual void | [noteKeyStateChanged](#aeb34cdd426f8f062007095703e9c0f0d) ()=0 |
|  | Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has changed its key state. |
| virtual void | [renderNextBlock](#a094c008fdc7752023e766d5673d6a052) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > &outputBuffer, int startSample, int numSamples)=0 |
|  | Renders the next block of data for this voice. |
| virtual void | [renderNextBlock](#ac83386d98402a6399fad08df339f6fab) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< double > &, int, int) |
|  | Renders the next block of 64-bit data for this voice. |
| virtual void | [setCurrentSampleRate](#a1c1a59a0fdd9e7114cebf5ba386deeba) (double newRate) |
|  | Changes the voice's reference sample rate. |
| double | [getSampleRate](#a5ce95ffe292e0f2a33238bdb48ef2079) () const noexcept |
|  | Returns the current target sample rate at which rendering is being done. |

|  |  |
| --- | --- |
| Public Attributes | |
| [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) | [noteOnTime](#a686364429fe235873b25ef178ce382fd) = 0 |
|  | This will be set to an incrementing counter value in [MPESynthesiser::startVoice()](classjuce_1_1MPESynthesiser.html#a3a89733d998d3a16c3859be2e39faf4c "Starts a specified voice and tells it to play a particular MPENote.") and can be used to determine the order in which voices started. |

|  |  |
| --- | --- |
| Protected Member Functions | |
| void | [clearCurrentNote](#a007019bf82dad41504ea6f42a447ad57) () noexcept |
|  | Resets the state of this voice after a sound has finished playing. |

|  |  |
| --- | --- |
| Protected Attributes | |
| double | [currentSampleRate](#a9f6f8b3d3f36b80ee46df9f46b0c3f6d) = 0.0 |
| [MPENote](structjuce_1_1MPENote.html) | [currentlyPlayingNote](#ab43cea7fe82e1e8b67d5ce068d1ff6d0) |

## Constructors and Destructors

## [◆](#a7b12eac94d670ecd16640b3b3e05c18f)MPESynthesiserVoice()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::MPESynthesiserVoice::MPESynthesiserVoice | ( |  | ) |  |

Constructor.

Referenced by [MPESynthesiser](#aebcea52f3e1e4b4b3f803e86ae4f879b).

## [◆](#a1a89335c420783d40b8ee3e1a05999b4)~MPESynthesiserVoice()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual juce::MPESynthesiserVoice::~MPESynthesiserVoice | ( |  | ) |  | | virtual |

Destructor.

## Member Functions

## [◆](#a26a878548e690af8263bad336b67bfa6)getCurrentlyPlayingNote()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MPENote](structjuce_1_1MPENote.html) juce::MPESynthesiserVoice::getCurrentlyPlayingNote | ( |  | ) | const | | inlinenoexcept |

Returns the [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") that this voice is currently playing.

Returns an invalid [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") if no note is playing (you can check this using [MPENote::isValid()](structjuce_1_1MPENote.html#aefda194d8fde991181276b0534f83083 "Checks whether the MPE note is valid.") or MPEVoice::isActive()).

References [currentlyPlayingNote](#ab43cea7fe82e1e8b67d5ce068d1ff6d0).

## [◆](#aa177004a969556d05bc4d1c63943a60e)isCurrentlyPlayingNote()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPESynthesiserVoice::isCurrentlyPlayingNote | ( | [MPENote](structjuce_1_1MPENote.html) | *note* | ) | const | | noexcept |

Returns true if the voice is currently playing the given [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") (as identified by the note's initial note number and MIDI channel).

## [◆](#ac98faa75d8b0d3ba0ae773c9acd91d78)isActive()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual bool juce::MPESynthesiserVoice::isActive | ( |  | ) | const | | inlinevirtual |

Returns true if this voice is currently busy playing a sound.

By default this just checks whether [getCurrentlyPlayingNote()](#a26a878548e690af8263bad336b67bfa6 "Returns the MPENote that this voice is currently playing.") returns a valid MPE note, but can be overridden for more advanced checking.

References [currentlyPlayingNote](#ab43cea7fe82e1e8b67d5ce068d1ff6d0).

## [◆](#aeda7d897db5c126b90aceb9b28055d1d)isPlayingButReleased()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPESynthesiserVoice::isPlayingButReleased | ( |  | ) | const | | noexcept |

Returns true if a voice is sounding in its release phase.

## [◆](#a2f3cbd960ffdc12bbb6597ae882bba6d)noteStarted()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::noteStarted | ( |  | ) |  | | pure virtual |

Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that a new note has started on it.

This will be called during the rendering callback, so must be fast and thread-safe.

References [noteStarted()](#a2f3cbd960ffdc12bbb6597ae882bba6d).

Referenced by [noteStarted()](#a2f3cbd960ffdc12bbb6597ae882bba6d).

## [◆](#aa0ddb5ab76042c15ecca5dbc7983af92)noteStopped()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::noteStopped | ( | bool | *allowTailOff* | ) |  | | pure virtual |

Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has stopped.

This will be called during the rendering callback, so must be fast and thread-safe.

If allowTailOff is false or the voice doesn't want to tail-off, then it must stop all sound immediately, and must call [clearCurrentNote()](#a007019bf82dad41504ea6f42a447ad57 "Resets the state of this voice after a sound has finished playing.") to reset the state of this voice and allow the synth to reassign it another sound.

If allowTailOff is true and the voice decides to do a tail-off, then it's allowed to begin fading out its sound, and it can stop playing until it's finished. As soon as it finishes playing (during the rendering callback), it must make sure that it calls [clearCurrentNote()](#a007019bf82dad41504ea6f42a447ad57 "Resets the state of this voice after a sound has finished playing.").

References [noteStopped()](#aa0ddb5ab76042c15ecca5dbc7983af92).

Referenced by [noteStopped()](#aa0ddb5ab76042c15ecca5dbc7983af92).

## [◆](#ab9d7579834ae9e54bed45a34725b5715)notePressureChanged()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::notePressureChanged | ( |  | ) |  | | pure virtual |

Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has changed its pressure value.

This will be called during the rendering callback, so must be fast and thread-safe.

References [notePressureChanged()](#ab9d7579834ae9e54bed45a34725b5715).

Referenced by [notePressureChanged()](#ab9d7579834ae9e54bed45a34725b5715).

## [◆](#aaf84699b76b59d10c2fc634577bb047e)notePitchbendChanged()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::notePitchbendChanged | ( |  | ) |  | | pure virtual |

Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has changed its pitchbend value.

This will be called during the rendering callback, so must be fast and thread-safe.

Note: You can call currentlyPlayingNote.getFrequencyInHertz() to find out the effective frequency of the note, as a sum of the initial note number, the per-note pitchbend and the master pitchbend.

References [notePitchbendChanged()](#aaf84699b76b59d10c2fc634577bb047e).

Referenced by [notePitchbendChanged()](#aaf84699b76b59d10c2fc634577bb047e).

## [◆](#a13ca485c9bba0d698c2cc70d77960003)noteTimbreChanged()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::noteTimbreChanged | ( |  | ) |  | | pure virtual |

Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has changed its timbre value.

This will be called during the rendering callback, so must be fast and thread-safe.

References [noteTimbreChanged()](#a13ca485c9bba0d698c2cc70d77960003).

Referenced by [noteTimbreChanged()](#a13ca485c9bba0d698c2cc70d77960003).

## [◆](#aeb34cdd426f8f062007095703e9c0f0d)noteKeyStateChanged()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::noteKeyStateChanged | ( |  | ) |  | | pure virtual |

Called by the [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") to let the voice know that its currently playing note has changed its key state.

This typically happens when a sustain or sostenuto pedal is pressed or released (on an MPE channel relevant for this note), or if the note key is lifted while the sustained or sostenuto pedal is still held down. This will be called during the rendering callback, so must be fast and thread-safe.

References [noteKeyStateChanged()](#aeb34cdd426f8f062007095703e9c0f0d).

Referenced by [noteKeyStateChanged()](#aeb34cdd426f8f062007095703e9c0f0d).

## [◆](#a094c008fdc7752023e766d5673d6a052)renderNextBlock() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::renderNextBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > & | *outputBuffer*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | pure virtual |

Renders the next block of data for this voice.

The output audio data must be added to the current contents of the buffer provided. Only the region of the buffer between startSample and (startSample + numSamples) should be altered by this method.

If the voice is currently silent, it should just return without doing anything.

If the sound that the voice is playing finishes during the course of this rendered block, it must call [clearCurrentNote()](#a007019bf82dad41504ea6f42a447ad57 "Resets the state of this voice after a sound has finished playing."), to tell the synthesiser that it has finished.

The size of the blocks that are rendered can change each time it is called, and may involve rendering as little as 1 sample at a time. In between rendering callbacks, the voice's methods will be called to tell it about note and controller events.

References [renderNextBlock()](#a094c008fdc7752023e766d5673d6a052).

Referenced by [renderNextBlock()](#ac83386d98402a6399fad08df339f6fab), and [renderNextBlock()](#a094c008fdc7752023e766d5673d6a052).

## [◆](#ac83386d98402a6399fad08df339f6fab)renderNextBlock() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::renderNextBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< double > & | , | |  |  | int | , | |  |  | int | ) | | inlinevirtual |

Renders the next block of 64-bit data for this voice.

Support for 64-bit audio is optional. You can choose to not override this method if you don't need it (the default implementation simply does nothing).

References [renderNextBlock()](#a094c008fdc7752023e766d5673d6a052).

## [◆](#a1c1a59a0fdd9e7114cebf5ba386deeba)setCurrentSampleRate()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserVoice::setCurrentSampleRate | ( | double | *newRate* | ) |  | | inlinevirtual |

Changes the voice's reference sample rate.

The rate is set so that subclasses know the output rate and can set their pitch accordingly.

This method is called by the synth, and subclasses can access the current rate with the currentSampleRate member.

References [currentSampleRate](#a9f6f8b3d3f36b80ee46df9f46b0c3f6d).

## [◆](#a5ce95ffe292e0f2a33238bdb48ef2079)getSampleRate()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::MPESynthesiserVoice::getSampleRate | ( |  | ) | const | | inlinenoexcept |

Returns the current target sample rate at which rendering is being done.

Subclasses may need to know this so that they can pitch things correctly.

References [currentSampleRate](#a9f6f8b3d3f36b80ee46df9f46b0c3f6d).

## [◆](#a007019bf82dad41504ea6f42a447ad57)clearCurrentNote()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MPESynthesiserVoice::clearCurrentNote | ( |  | ) |  | | protectednoexcept |

Resets the state of this voice after a sound has finished playing.

The subclass must call this when it finishes playing a note and becomes available to play new ones.

It must either call it in the stopNote() method, or if the voice is tailing off, then it should call it later during the renderNextBlock method, as soon as it finishes its tail-off.

It can also be called at any time during the render callback if the sound happens to have finished, e.g. if it's playing a sample and the sample finishes.

## Member Data Documentation

## [◆](#a686364429fe235873b25ef178ce382fd)noteOnTime

|  |
| --- |
| [uint32](namespacejuce.html#a49503ea465acbe79f78e29642fdee050) juce::MPESynthesiserVoice::noteOnTime = 0 |

This will be set to an incrementing counter value in [MPESynthesiser::startVoice()](classjuce_1_1MPESynthesiser.html#a3a89733d998d3a16c3859be2e39faf4c "Starts a specified voice and tells it to play a particular MPENote.") and can be used to determine the order in which voices started.

## [◆](#a9f6f8b3d3f36b80ee46df9f46b0c3f6d)currentSampleRate

|  |  |  |
| --- | --- | --- |
| |  | | --- | | double juce::MPESynthesiserVoice::currentSampleRate = 0.0 | | protected |

Referenced by [getSampleRate()](#a5ce95ffe292e0f2a33238bdb48ef2079), and [setCurrentSampleRate()](#a1c1a59a0fdd9e7114cebf5ba386deeba).

## [◆](#ab43cea7fe82e1e8b67d5ce068d1ff6d0)currentlyPlayingNote

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [MPENote](structjuce_1_1MPENote.html) juce::MPESynthesiserVoice::currentlyPlayingNote | | protected |

Referenced by [getCurrentlyPlayingNote()](#a26a878548e690af8263bad336b67bfa6), and [isActive()](#ac98faa75d8b0d3ba0ae773c9acd91d78).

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