- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [Synthesiser](classjuce_1_1Synthesiser.html)

[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[Protected Attributes](#pro-attribs) |
[List of all members](classjuce_1_1Synthesiser-members.html)

juce::Synthesiser Class Reference

## Detailed Description

Base class for a musical device that can play sounds.

To create a synthesiser, you'll need to create a subclass of [SynthesiserSound](classjuce_1_1SynthesiserSound.html "Describes one of the sounds that a Synthesiser can play.") to describe each sound available to your synth, and a subclass of [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html "Represents a voice that a Synthesiser can use to play a SynthesiserSound.") which can play back one of these sounds.

Then you can use the [addVoice()](#a70e625508e917cf11bc15f542763caf8 "Adds a new voice to the synth.") and [addSound()](#a90e0d3c6dfba17b4c9f170399e627eb7 "Adds a new sound to the synthesiser.") methods to give the synthesiser a set of sounds, and a set of voices it can use to play them. If you only give it one voice it will be monophonic - the more voices it has, the more polyphony it'll have available.

Then repeatedly call the [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output.") method to produce the audio. Any midi events that go in will be scanned for note on/off messages, and these are used to start and stop the voices playing the appropriate sounds.

While it's playing, you can also cause notes to be triggered by calling the [noteOn()](#adb564dd6574aff366b84b51d547e3ea3 "Triggers a note-on event."), [noteOff()](#a71972d84af137d48467bafd522933461 "Triggers a note-off event.") and other controller methods.

Before rendering, be sure to call the [setCurrentPlaybackSampleRate()](#a721dc0b9dd4ac147e828486b043569a6 "Tells the synthesiser what the sample rate is for the audio it's being used to render.") to tell it what the target playback rate is. This value is passed on to the voices so that they can pitch their output correctly.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/synthesisers/[juce\_Synthesiser.h](juce__Synthesiser_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [Synthesiser](#a0a7b5b26549184ed19c7aeebbe96931b) () |
|  | Creates a new synthesiser. |
| virtual | [~Synthesiser](#adbafaa3da9f926d37eecf30bc68cb59d) () |
|  | Destructor. |
| void | [clearVoices](#adce533aa93d246d6a68ec8161a7dd4de) () |
|  | Deletes all voices. |
| int | [getNumVoices](#aadd43f2722cd4914520b7aac5e0c5046) () const noexcept |
|  | Returns the number of voices that have been added. |
| [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* | [getVoice](#ac99812754a86292ce553066a41fc7d94) (int index) const |
|  | Returns one of the voices that have been added. |
| [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* | [addVoice](#a70e625508e917cf11bc15f542763caf8) ([SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \*newVoice) |
|  | Adds a new voice to the synth. |
| void | [removeVoice](#a2c8456f8d80a0c2aa9079139868989ea) (int index) |
|  | Deletes one of the voices. |
| void | [clearSounds](#a5ef47ca4258f80551adc30407c2676b8) () |
|  | Deletes all sounds. |
| int | [getNumSounds](#a74b81610165981b39f988f1bb4595165) () const noexcept |
|  | Returns the number of sounds that have been added to the synth. |
| [SynthesiserSound::Ptr](classjuce_1_1SynthesiserSound.html#acad1bcca9aa181155e8c4a13733496d7) | [getSound](#ab84c9f2065ea3866d47a1f1f582265f1) (int index) const noexcept |
|  | Returns one of the sounds. |
| [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \* | [addSound](#a90e0d3c6dfba17b4c9f170399e627eb7) (const [SynthesiserSound::Ptr](classjuce_1_1SynthesiserSound.html#acad1bcca9aa181155e8c4a13733496d7) &newSound) |
|  | Adds a new sound to the synthesiser. |
| void | [removeSound](#a6a23a532ac6f393c4a7f6bb63ec147ad) (int index) |
|  | Removes and deletes one of the sounds. |
| void | [setNoteStealingEnabled](#ab5598db97623b40c14c4260253ebfdb5) (bool shouldStealNotes) |
|  | If set to true, then the synth will try to take over an existing voice if it runs out and needs to play another note. |
| bool | [isNoteStealingEnabled](#aaf86bf089e85af82d085e2c1bf318731) () const noexcept |
|  | Returns true if note-stealing is enabled. |
| virtual void | [noteOn](#adb564dd6574aff366b84b51d547e3ea3) (int midiChannel, int midiNoteNumber, float velocity) |
|  | Triggers a note-on event. |
| virtual void | [noteOff](#a71972d84af137d48467bafd522933461) (int midiChannel, int midiNoteNumber, float velocity, bool allowTailOff) |
|  | Triggers a note-off event. |
| virtual void | [allNotesOff](#aa1a3e9419f7239c476edee3616afc934) (int midiChannel, bool allowTailOff) |
|  | Turns off all notes. |
| virtual void | [handlePitchWheel](#a080a414631496b03100fd370ce372d8d) (int midiChannel, int wheelValue) |
|  | Sends a pitch-wheel message to any active voices. |
| virtual void | [handleController](#ae4ba69e1a77d5173728ff49b454857df) (int midiChannel, int controllerNumber, int controllerValue) |
|  | Sends a midi controller message to any active voices. |
| virtual void | [handleAftertouch](#a77871112b0436c0404cec5822db4a1d1) (int midiChannel, int midiNoteNumber, int aftertouchValue) |
|  | Sends an aftertouch message. |
| virtual void | [handleChannelPressure](#a93be6ab3f4f781ef39dcee4d8634fd02) (int midiChannel, int channelPressureValue) |
|  | Sends a channel pressure message. |
| virtual void | [handleSustainPedal](#a9f88c2bfe49ee0597a5fd73f31c9f657) (int midiChannel, bool isDown) |
|  | Handles a sustain pedal event. |
| virtual void | [handleSostenutoPedal](#a129b9c68d353abab0170f79579e18fd5) (int midiChannel, bool isDown) |
|  | Handles a sostenuto pedal event. |
| virtual void | [handleSoftPedal](#a0a74d27c5775b0ffb0c827ea38983f4a) (int midiChannel, bool isDown) |
|  | Can be overridden to handle soft pedal events. |
| virtual void | [handleProgramChange](#aeed98126d449faef5d6c32a35f8fe682) (int midiChannel, int programNumber) |
|  | Can be overridden to handle an incoming program change message. |
| virtual void | [setCurrentPlaybackSampleRate](#a721dc0b9dd4ac147e828486b043569a6) (double sampleRate) |
|  | Tells the synthesiser what the sample rate is for the audio it's being used to render. |
| void | [renderNextBlock](#a50c91e339697031682e7afb5ecc705c9) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > &outputAudio, const [MidiBuffer](classjuce_1_1MidiBuffer.html) &inputMidi, int startSample, int numSamples) |
|  | Creates the next block of audio output. |
| void | [renderNextBlock](#a46cb3c16c0fcd7861e3e20968580319c) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< double > &outputAudio, const [MidiBuffer](classjuce_1_1MidiBuffer.html) &inputMidi, int startSample, int numSamples) |
| double | [getSampleRate](#a868e36b65ed7c644e886c66619eb2113) () const noexcept |
|  | Returns the current target sample rate at which rendering is being done. |
| void | [setMinimumRenderingSubdivisionSize](#af443c63586564f7203b69765a336ae64) (int numSamples, bool shouldBeStrict=false) noexcept |
|  | Sets a minimum limit on the size to which audio sub-blocks will be divided when rendering. |

|  |  |
| --- | --- |
| Protected Member Functions | |
| virtual void | [renderVoices](#a28fba67b4b3c75edf8aec4eba305fe36) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > &outputAudio, int startSample, int numSamples) |
|  | Renders the voices for the given range. |
| virtual void | [renderVoices](#ae0b0f08451c59aaba5923fcebf1eb12b) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< double > &outputAudio, int startSample, int numSamples) |
| virtual [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* | [findFreeVoice](#ad5f021d90ca95cc5aaa7f4c481679b58) ([SynthesiserSound](classjuce_1_1SynthesiserSound.html) \*soundToPlay, int midiChannel, int midiNoteNumber, bool stealIfNoneAvailable) const |
|  | Searches through the voices to find one that's not currently playing, and which can play the given sound. |
| virtual [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* | [findVoiceToSteal](#a1be081429432ab1e3d0265a73862ed81) ([SynthesiserSound](classjuce_1_1SynthesiserSound.html) \*soundToPlay, int midiChannel, int midiNoteNumber) const |
|  | Chooses a voice that is most suitable for being re-used. |
| void | [startVoice](#a472658149a254a11eb3ada3e07d48bff) ([SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \*voice, [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \*sound, int midiChannel, int midiNoteNumber, float velocity) |
|  | Starts a specified voice playing a particular sound. |
| void | [stopVoice](#a7135538d2e613ce8089b6f7136732039) ([SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \*, float velocity, bool allowTailOff) |
|  | Stops a given voice. |
| virtual void | [handleMidiEvent](#a7e693169dbf3ca13f757e9ce78be56ea) (const [MidiMessage](classjuce_1_1MidiMessage.html) &) |
|  | Can be overridden to do custom handling of incoming midi events. |

|  |  |
| --- | --- |
| Protected Attributes | |
| [CriticalSection](classjuce_1_1CriticalSection.html) | [lock](#abefa3bdff89796310829275d14850f88) |
|  | This is used to control access to the rendering callback and the note trigger methods. |
| [OwnedArray](classjuce_1_1OwnedArray.html)< [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) > | [voices](#aae80bda3bd2db22e672c2545b1d839a1) |
| [ReferenceCountedArray](classjuce_1_1ReferenceCountedArray.html)< [SynthesiserSound](classjuce_1_1SynthesiserSound.html) > | [sounds](#ad2a40472f68e4eab249582a131f8a575) |
| int | [lastPitchWheelValues](#ac477122146ea1919ffb07e1332f04922) [16] |
|  | The last pitch-wheel values for each midi channel. |

## Constructors and Destructors

## [◆](#a0a7b5b26549184ed19c7aeebbe96931b)Synthesiser()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::Synthesiser::Synthesiser | ( |  | ) |  |

Creates a new synthesiser.

You'll need to add some sounds and voices before it'll make any sound.

Referenced by [handleMidiEvent()](#a7e693169dbf3ca13f757e9ce78be56ea).

## [◆](#adbafaa3da9f926d37eecf30bc68cb59d)~Synthesiser()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual juce::Synthesiser::~Synthesiser | ( |  | ) |  | | virtual |

Destructor.

## Member Functions

## [◆](#adce533aa93d246d6a68ec8161a7dd4de)clearVoices()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::Synthesiser::clearVoices | ( |  | ) |  |

Deletes all voices.

## [◆](#aadd43f2722cd4914520b7aac5e0c5046)getNumVoices()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::Synthesiser::getNumVoices | ( |  | ) | const | | inlinenoexcept |

Returns the number of voices that have been added.

References [voices](#aae80bda3bd2db22e672c2545b1d839a1).

## [◆](#ac99812754a86292ce553066a41fc7d94)getVoice()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* juce::Synthesiser::getVoice | ( | int | *index* | ) | const |

Returns one of the voices that have been added.

## [◆](#a70e625508e917cf11bc15f542763caf8)addVoice()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* juce::Synthesiser::addVoice | ( | [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* | *newVoice* | ) |  |

Adds a new voice to the synth.

All the voices should be the same class of object and are treated equally.

The object passed in will be managed by the synthesiser, which will delete it later on when no longer needed. The caller should not retain a pointer to the voice.

## [◆](#a2c8456f8d80a0c2aa9079139868989ea)removeVoice()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::Synthesiser::removeVoice | ( | int | *index* | ) |  |

Deletes one of the voices.

## [◆](#a5ef47ca4258f80551adc30407c2676b8)clearSounds()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::Synthesiser::clearSounds | ( |  | ) |  |

Deletes all sounds.

## [◆](#a74b81610165981b39f988f1bb4595165)getNumSounds()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::Synthesiser::getNumSounds | ( |  | ) | const | | inlinenoexcept |

Returns the number of sounds that have been added to the synth.

References [sounds](#ad2a40472f68e4eab249582a131f8a575).

## [◆](#ab84c9f2065ea3866d47a1f1f582265f1)getSound()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [SynthesiserSound::Ptr](classjuce_1_1SynthesiserSound.html#acad1bcca9aa181155e8c4a13733496d7) juce::Synthesiser::getSound | ( | int | *index* | ) | const | | inlinenoexcept |

Returns one of the sounds.

References [sounds](#ad2a40472f68e4eab249582a131f8a575).

## [◆](#a90e0d3c6dfba17b4c9f170399e627eb7)addSound()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \* juce::Synthesiser::addSound | ( | const [SynthesiserSound::Ptr](classjuce_1_1SynthesiserSound.html#acad1bcca9aa181155e8c4a13733496d7) & | *newSound* | ) |  |

Adds a new sound to the synthesiser.

The object passed in is reference counted, so will be deleted when the synthesiser and all voices are no longer using it.

## [◆](#a6a23a532ac6f393c4a7f6bb63ec147ad)removeSound()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::Synthesiser::removeSound | ( | int | *index* | ) |  |

Removes and deletes one of the sounds.

## [◆](#ab5598db97623b40c14c4260253ebfdb5)setNoteStealingEnabled()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::Synthesiser::setNoteStealingEnabled | ( | bool | *shouldStealNotes* | ) |  |

If set to true, then the synth will try to take over an existing voice if it runs out and needs to play another note.

The value of this boolean is passed into [findFreeVoice()](#ad5f021d90ca95cc5aaa7f4c481679b58 "Searches through the voices to find one that's not currently playing, and which can play the given so..."), so the result will depend on the implementation of this method.

## [◆](#aaf86bf089e85af82d085e2c1bf318731)isNoteStealingEnabled()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::Synthesiser::isNoteStealingEnabled | ( |  | ) | const | | inlinenoexcept |

Returns true if note-stealing is enabled.

See also
:   [setNoteStealingEnabled](#ab5598db97623b40c14c4260253ebfdb5 "If set to true, then the synth will try to take over an existing voice if it runs out and needs to pl...")

## [◆](#adb564dd6574aff366b84b51d547e3ea3)noteOn()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::noteOn | ( | int | *midiChannel*, | |  |  | int | *midiNoteNumber*, | |  |  | float | *velocity* ) | | virtual |

Triggers a note-on event.

The default method here will find all the sounds that want to be triggered by this note/channel. For each sound, it'll try to find a free voice, and use the voice to start playing the sound.

Subclasses might want to override this if they need a more complex algorithm.

This method will be called automatically according to the midi data passed into [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output."), but may be called explicitly too.

The midiChannel parameter is the channel, between 1 and 16 inclusive.

## [◆](#a71972d84af137d48467bafd522933461)noteOff()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::noteOff | ( | int | *midiChannel*, | |  |  | int | *midiNoteNumber*, | |  |  | float | *velocity*, | |  |  | bool | *allowTailOff* ) | | virtual |

Triggers a note-off event.

This will turn off any voices that are playing a sound for the given note/channel.

If allowTailOff is true, the voices will be allowed to fade out the notes gracefully (if they can do). If this is false, the notes will all be cut off immediately.

This method will be called automatically according to the midi data passed into [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output."), but may be called explicitly too.

The midiChannel parameter is the channel, between 1 and 16 inclusive.

## [◆](#aa1a3e9419f7239c476edee3616afc934)allNotesOff()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::allNotesOff | ( | int | *midiChannel*, | |  |  | bool | *allowTailOff* ) | | virtual |

Turns off all notes.

This will turn off any voices that are playing a sound on the given midi channel.

If midiChannel is 0 or less, then all voices will be turned off, regardless of which channel they're playing. Otherwise it represents a valid midi channel, from 1 to 16 inclusive.

If allowTailOff is true, the voices will be allowed to fade out the notes gracefully (if they can do). If this is false, the notes will all be cut off immediately.

This method will be called automatically according to the midi data passed into [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output."), but may be called explicitly too.

## [◆](#a080a414631496b03100fd370ce372d8d)handlePitchWheel()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::handlePitchWheel | ( | int | *midiChannel*, | |  |  | int | *wheelValue* ) | | virtual |

Sends a pitch-wheel message to any active voices.

This will send a pitch-wheel message to any voices that are playing sounds on the given midi channel.

This method will be called automatically according to the midi data passed into [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output."), but may be called explicitly too.

Parameters
:   |  |  |
    | --- | --- |
    | midiChannel | the midi channel, from 1 to 16 inclusive |
    | wheelValue | the wheel position, from 0 to 0x3fff, as returned by [MidiMessage::getPitchWheelValue()](classjuce_1_1MidiMessage.html#afba9e2792f384f17d0575cae3b187f62 "Returns the pitch wheel position from a pitch-wheel move message.") |

## [◆](#ae4ba69e1a77d5173728ff49b454857df)handleController()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::handleController | ( | int | *midiChannel*, | |  |  | int | *controllerNumber*, | |  |  | int | *controllerValue* ) | | virtual |

Sends a midi controller message to any active voices.

This will send a midi controller message to any voices that are playing sounds on the given midi channel.

This method will be called automatically according to the midi data passed into [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output."), but may be called explicitly too.

Parameters
:   |  |  |
    | --- | --- |
    | midiChannel | the midi channel, from 1 to 16 inclusive |
    | controllerNumber | the midi controller type, as returned by [MidiMessage::getControllerNumber()](classjuce_1_1MidiMessage.html#a40a5378853e6ea2cb567f0c9d31083f4 "Returns the controller number of a controller message.") |
    | controllerValue | the midi controller value, between 0 and 127, as returned by [MidiMessage::getControllerValue()](classjuce_1_1MidiMessage.html#ab9ea385dfd4c3dc441f44d438e77dce1 "Returns the controller value from a controller message.") |

## [◆](#a77871112b0436c0404cec5822db4a1d1)handleAftertouch()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::handleAftertouch | ( | int | *midiChannel*, | |  |  | int | *midiNoteNumber*, | |  |  | int | *aftertouchValue* ) | | virtual |

Sends an aftertouch message.

This will send an aftertouch message to any voices that are playing sounds on the given midi channel and note number.

This method will be called automatically according to the midi data passed into [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output."), but may be called explicitly too.

Parameters
:   |  |  |
    | --- | --- |
    | midiChannel | the midi channel, from 1 to 16 inclusive |
    | midiNoteNumber | the midi note number, 0 to 127 |
    | aftertouchValue | the aftertouch value, between 0 and 127, as returned by MidiMessage::getAftertouchValue() |

## [◆](#a93be6ab3f4f781ef39dcee4d8634fd02)handleChannelPressure()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::handleChannelPressure | ( | int | *midiChannel*, | |  |  | int | *channelPressureValue* ) | | virtual |

Sends a channel pressure message.

This will send a channel pressure message to any voices that are playing sounds on the given midi channel.

This method will be called automatically according to the midi data passed into [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output."), but may be called explicitly too.

Parameters
:   |  |  |
    | --- | --- |
    | midiChannel | the midi channel, from 1 to 16 inclusive |
    | channelPressureValue | the pressure value, between 0 and 127, as returned by [MidiMessage::getChannelPressureValue()](classjuce_1_1MidiMessage.html#a4644b1b4cade54893c2d0cd26f207a88 "Returns the pressure from a channel pressure change message.") |

## [◆](#a9f88c2bfe49ee0597a5fd73f31c9f657)handleSustainPedal()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::handleSustainPedal | ( | int | *midiChannel*, | |  |  | bool | *isDown* ) | | virtual |

Handles a sustain pedal event.

## [◆](#a129b9c68d353abab0170f79579e18fd5)handleSostenutoPedal()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::handleSostenutoPedal | ( | int | *midiChannel*, | |  |  | bool | *isDown* ) | | virtual |

Handles a sostenuto pedal event.

## [◆](#a0a74d27c5775b0ffb0c827ea38983f4a)handleSoftPedal()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::handleSoftPedal | ( | int | *midiChannel*, | |  |  | bool | *isDown* ) | | virtual |

Can be overridden to handle soft pedal events.

## [◆](#aeed98126d449faef5d6c32a35f8fe682)handleProgramChange()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::handleProgramChange | ( | int | *midiChannel*, | |  |  | int | *programNumber* ) | | virtual |

Can be overridden to handle an incoming program change message.

The base class implementation of this has no effect, but you may want to make your own synth react to program changes.

## [◆](#a721dc0b9dd4ac147e828486b043569a6)setCurrentPlaybackSampleRate()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::Synthesiser::setCurrentPlaybackSampleRate | ( | double | *sampleRate* | ) |  | | virtual |

Tells the synthesiser what the sample rate is for the audio it's being used to render.

This value is propagated to the voices so that they can use it to render the correct pitches.

## [◆](#a50c91e339697031682e7afb5ecc705c9)renderNextBlock() [1/2]

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::Synthesiser::renderNextBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > & | *outputAudio*, |
|  |  | const [MidiBuffer](classjuce_1_1MidiBuffer.html) & | *inputMidi*, |
|  |  | int | *startSample*, |
|  |  | int | *numSamples* ) |

Creates the next block of audio output.

This will process the next numSamples of data from all the voices, and add that output to the audio block supplied, starting from the offset specified. Note that the data will be added to the current contents of the buffer, so you should clear it before calling this method if necessary.

The midi events in the inputMidi buffer are parsed for note and controller events, and these are used to trigger the voices. Note that the startSample offset applies both to the audio output buffer and the midi input buffer, so any midi events with timestamps outside the specified region will be ignored.

## [◆](#a46cb3c16c0fcd7861e3e20968580319c)renderNextBlock() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::Synthesiser::renderNextBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< double > & | *outputAudio*, |
|  |  | const [MidiBuffer](classjuce_1_1MidiBuffer.html) & | *inputMidi*, |
|  |  | int | *startSample*, |
|  |  | int | *numSamples* ) |

## [◆](#a868e36b65ed7c644e886c66619eb2113)getSampleRate()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::Synthesiser::getSampleRate | ( |  | ) | const | | inlinenoexcept |

Returns the current target sample rate at which rendering is being done.

Subclasses may need to know this so that they can pitch things correctly.

## [◆](#af443c63586564f7203b69765a336ae64)setMinimumRenderingSubdivisionSize()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::Synthesiser::setMinimumRenderingSubdivisionSize | ( | int | *numSamples*, | |  |  | bool | *shouldBeStrict* = false ) | | noexcept |

Sets a minimum limit on the size to which audio sub-blocks will be divided when rendering.

When rendering, the audio blocks that are passed into [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output.") will be split up into smaller blocks that lie between all the incoming midi messages, and it is these smaller sub-blocks that are rendered with multiple calls to [renderVoices()](#a28fba67b4b3c75edf8aec4eba305fe36 "Renders the voices for the given range.").

Obviously in a pathological case where there are midi messages on every sample, then [renderVoices()](#a28fba67b4b3c75edf8aec4eba305fe36 "Renders the voices for the given range.") could be called once per sample and lead to poor performance, so this setting allows you to set a lower limit on the block size.

The default setting is 32, which means that midi messages are accurate to about < 1ms accuracy, which is probably fine for most purposes, but you may want to increase or decrease this value for your synth.

If shouldBeStrict is true, the audio sub-blocks will strictly never be smaller than numSamples.

If shouldBeStrict is false (default), the first audio sub-block in the buffer is allowed to be smaller, to make sure that the first MIDI event in a buffer will always be sample-accurate (this can sometimes help to avoid quantisation or phasing issues).

## [◆](#a28fba67b4b3c75edf8aec4eba305fe36)renderVoices() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::renderVoices | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > & | *outputAudio*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | protectedvirtual |

Renders the voices for the given range.

By default this just calls [renderNextBlock()](#a50c91e339697031682e7afb5ecc705c9 "Creates the next block of audio output.") on each voice, but you may need to override it to handle custom cases.

References [renderVoices()](#a28fba67b4b3c75edf8aec4eba305fe36).

Referenced by [renderVoices()](#ae0b0f08451c59aaba5923fcebf1eb12b), and [renderVoices()](#a28fba67b4b3c75edf8aec4eba305fe36).

## [◆](#ae0b0f08451c59aaba5923fcebf1eb12b)renderVoices() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::Synthesiser::renderVoices | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< double > & | *outputAudio*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | protectedvirtual |

References [renderVoices()](#a28fba67b4b3c75edf8aec4eba305fe36).

## [◆](#ad5f021d90ca95cc5aaa7f4c481679b58)findFreeVoice()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* juce::Synthesiser::findFreeVoice | ( | [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \* | *soundToPlay*, | |  |  | int | *midiChannel*, | |  |  | int | *midiNoteNumber*, | |  |  | bool | *stealIfNoneAvailable* ) const | | protectedvirtual |

Searches through the voices to find one that's not currently playing, and which can play the given sound.

Returns nullptr if all voices are busy and stealing isn't enabled.

To implement a custom note-stealing algorithm, you can either override this method, or (preferably) override [findVoiceToSteal()](#a1be081429432ab1e3d0265a73862ed81 "Chooses a voice that is most suitable for being re-used.").

References [findFreeVoice()](#ad5f021d90ca95cc5aaa7f4c481679b58).

Referenced by [findFreeVoice()](#ad5f021d90ca95cc5aaa7f4c481679b58).

## [◆](#a1be081429432ab1e3d0265a73862ed81)findVoiceToSteal()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* juce::Synthesiser::findVoiceToSteal | ( | [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \* | *soundToPlay*, | |  |  | int | *midiChannel*, | |  |  | int | *midiNoteNumber* ) const | | protectedvirtual |

Chooses a voice that is most suitable for being re-used.

The default method will attempt to find the oldest voice that isn't the bottom or top note being played. If that's not suitable for your synth, you can override this method and do something more cunning instead.

References [findVoiceToSteal()](#a1be081429432ab1e3d0265a73862ed81).

Referenced by [findVoiceToSteal()](#a1be081429432ab1e3d0265a73862ed81).

## [◆](#a472658149a254a11eb3ada3e07d48bff)startVoice()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::Synthesiser::startVoice | ( | [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* | *voice*, | |  |  | [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \* | *sound*, | |  |  | int | *midiChannel*, | |  |  | int | *midiNoteNumber*, | |  |  | float | *velocity* ) | | protected |

Starts a specified voice playing a particular sound.

You'll probably never need to call this, it's used internally by [noteOn()](#adb564dd6574aff366b84b51d547e3ea3 "Triggers a note-on event."), but may be needed by subclasses for custom behaviours.

References [startVoice()](#a472658149a254a11eb3ada3e07d48bff).

Referenced by [startVoice()](#a472658149a254a11eb3ada3e07d48bff).

## [◆](#a7135538d2e613ce8089b6f7136732039)stopVoice()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::Synthesiser::stopVoice | ( | [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) \* | , | |  |  | float | *velocity*, | |  |  | bool | *allowTailOff* ) | | protected |

Stops a given voice.

You should never need to call this, it's used internally by noteOff, but is protected in case it's useful for some custom subclasses. It basically just calls through to [SynthesiserVoice::stopNote()](classjuce_1_1SynthesiserVoice.html#a1191ebd48b56ad94bfc8aee6ddaacfcb "Called to stop a note."), and has some assertions to sanity-check a few things.

References [stopVoice()](#a7135538d2e613ce8089b6f7136732039).

Referenced by [stopVoice()](#a7135538d2e613ce8089b6f7136732039).

## [◆](#a7e693169dbf3ca13f757e9ce78be56ea)handleMidiEvent()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::Synthesiser::handleMidiEvent | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & |  | ) |  | | protectedvirtual |

Can be overridden to do custom handling of incoming midi events.

References [handleMidiEvent()](#a7e693169dbf3ca13f757e9ce78be56ea), [JUCE\_DECLARE\_NON\_COPYABLE\_WITH\_LEAK\_DETECTOR](juce__PlatformDefs_8h.html#a851b02724a8158a7f746c66b5758b3dd), and [Synthesiser()](#a0a7b5b26549184ed19c7aeebbe96931b).

Referenced by [handleMidiEvent()](#a7e693169dbf3ca13f757e9ce78be56ea).

## Member Data Documentation

## [◆](#abefa3bdff89796310829275d14850f88)lock

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [CriticalSection](classjuce_1_1CriticalSection.html) juce::Synthesiser::lock | | protected |

This is used to control access to the rendering callback and the note trigger methods.

## [◆](#aae80bda3bd2db22e672c2545b1d839a1)voices

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [OwnedArray](classjuce_1_1OwnedArray.html)<[SynthesiserVoice](classjuce_1_1SynthesiserVoice.html)> juce::Synthesiser::voices | | protected |

Referenced by [getNumVoices()](#aadd43f2722cd4914520b7aac5e0c5046).

## [◆](#ad2a40472f68e4eab249582a131f8a575)sounds

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [ReferenceCountedArray](classjuce_1_1ReferenceCountedArray.html)<[SynthesiserSound](classjuce_1_1SynthesiserSound.html)> juce::Synthesiser::sounds | | protected |

Referenced by [getNumSounds()](#a74b81610165981b39f988f1bb4595165), and [getSound()](#ab84c9f2065ea3866d47a1f1f582265f1).

## [◆](#ac477122146ea1919ffb07e1332f04922)lastPitchWheelValues

|  |  |  |
| --- | --- | --- |
| |  | | --- | | int juce::Synthesiser::lastPitchWheelValues[16] | | protected |

The last pitch-wheel values for each midi channel.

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