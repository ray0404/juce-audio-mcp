- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPESynthesiser](classjuce_1_1MPESynthesiser.html)

[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[Protected Attributes](#pro-attribs) |
[List of all members](classjuce_1_1MPESynthesiser-members.html)

juce::MPESynthesiser Class Reference

## Detailed Description

Base class for an MPE-compatible musical device that can play sounds.

This class extends [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html "Derive from this class to create a basic audio generator capable of MPE.") by adding the concept of voices, each of which can play a sound triggered by a [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") that can be modulated by MPE dimensions like pressure, pitchbend, and timbre, while the note is sounding.

To create a synthesiser, you'll need to create a subclass of [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html "Represents an MPE voice that an MPESynthesiser can use to play a sound.") which can play back one of these sounds at a time.

Then you can use the [addVoice()](#a77f6fce5c015b6928e558420272cd7b7 "Adds a new voice to the synth.") methods to give the synthesiser a set of voices it can use to play notes. If you only give it one voice it will be monophonic - the more voices it has, the more polyphony it'll have available.

Then repeatedly call the [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output.") method to produce the audio (inherited from [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html "Derive from this class to create a basic audio generator capable of MPE.")). The voices will be started, stopped, and modulated automatically, based on the MPE/MIDI messages that the synthesiser receives.

Before rendering, be sure to call the [setCurrentPlaybackSampleRate()](#a37338f12920bd9736cf1d48845b22b9b "Tells the synthesiser what the sample rate is for the audio it's being used to render.") to tell it what the target playback rate is. This value is passed on to the voices so that they can pitch their output correctly.

See also
:   [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html "Derive from this class to create a basic audio generator capable of MPE."), [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html "Represents an MPE voice that an MPESynthesiser can use to play a sound."), [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note."), [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPESynthesiser.h](juce__MPESynthesiser_8h.html)

Inheritance diagram for juce::MPESynthesiser:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPESynthesiser](#a2204b3d513a4ee88002e459d83e0a9bb) () |
|  | Constructor. |
|  | [MPESynthesiser](#a5999dbf0158ca06e13507298297085b0) ([MPEInstrument](classjuce_1_1MPEInstrument.html) &instrumentToUse) |
|  | Constructor to pass to the synthesiser a custom [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.") object to handle the MPE note state, MIDI channel assignment etc. |
|  | [~MPESynthesiser](#a8f8762ff1f1444941225da1e07233a04) () override |
|  | Destructor. |
| void | [clearVoices](#a68f875666e7860cb6028a26a5e082c53) () |
|  | Deletes all voices. |
| int | [getNumVoices](#a8389720065732003c77cf758eef7a158) () const noexcept |
|  | Returns the number of voices that have been added. |
| [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* | [getVoice](#ab6361d66db2e95cf109a066b60caf210) (int index) const |
|  | Returns one of the voices that have been added. |
| void | [addVoice](#a77f6fce5c015b6928e558420272cd7b7) ([MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \*newVoice) |
|  | Adds a new voice to the synth. |
| void | [removeVoice](#a0e41581255301585eaad9acaf2e9b4f7) (int index) |
|  | Deletes one of the voices. |
| void | [reduceNumVoices](#a13879357fb3128b95328002c9df26a0f) (int newNumVoices) |
|  | Reduces the number of voices to newNumVoices. |
| virtual void | [turnOffAllVoices](#a50f010d0ed2f3fb54b85496faebae42c) (bool allowTailOff) |
|  | Release all MPE notes and turn off all voices. |
| void | [setVoiceStealingEnabled](#a95ce30122ccf7166d089af28fc5afb5a) (bool shouldSteal) noexcept |
|  | If set to true, then the synth will try to take over an existing voice if it runs out and needs to play another note. |
| bool | [isVoiceStealingEnabled](#a15a0d26a033bd71f43af409281bc902d) () const noexcept |
|  | Returns true if note-stealing is enabled. |
| void | [setCurrentPlaybackSampleRate](#a37338f12920bd9736cf1d48845b22b9b) (double newRate) override |
|  | Tells the synthesiser what the sample rate is for the audio it's being used to render. |
| void | [handleMidiEvent](#af129bda4ca79cf8d181cf2309fc5a666) (const [MidiMessage](classjuce_1_1MidiMessage.html) &) override |
|  | Handle incoming MIDI events. |
| virtual void | [handleController](#af74182d5984cd54a02da75b757d308d1) (int, int, int) |
|  | Callback for MIDI controller messages. |
| virtual void | [handleProgramChange](#ae113c963526232970b556dff8a4039fc) (int, int) |
|  | Callback for MIDI program change messages. |
| Public Member Functions inherited from [juce::MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html) | |
|  | [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html#af6ba9ae35f0a3d65f1cafa0c6acd646a) () |
|  | Constructor. |
|  | [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html#a17df35d201ffd5136835a314fe81916d) ([MPEInstrument](classjuce_1_1MPEInstrument.html) &[instrument](structjuce_1_1MPESynthesiserBase.html#a84f23ca66f5563a94c32cfb375160ca9)) |
|  | Constructor. |
| [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) | [getZoneLayout](structjuce_1_1MPESynthesiserBase.html#a3d520bc41d8f2344397ca324ab032f7c) () const noexcept |
|  | Returns the synthesiser's internal MPE zone layout. |
| void | [setZoneLayout](structjuce_1_1MPESynthesiserBase.html#a554920a4c8877238adbc5353442dbd95) ([MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) newLayout) |
|  | Re-sets the synthesiser's internal MPE zone layout to the one passed in. |
| double | [getSampleRate](structjuce_1_1MPESynthesiserBase.html#ac83a703ed74d37fa716ffab61c169be1) () const noexcept |
|  | Returns the current target sample rate at which rendering is being done. |
| template<typename floatType> | |
| void | [renderNextBlock](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< floatType > &outputAudio, const [MidiBuffer](classjuce_1_1MidiBuffer.html) &inputMidi, int startSample, int numSamples) |
|  | Creates the next block of audio output. |
| void | [setMinimumRenderingSubdivisionSize](structjuce_1_1MPESynthesiserBase.html#aebfe93ba9f10abf1f2a5e80debb92bd2) (int numSamples, bool shouldBeStrict=false) noexcept |
|  | Sets a minimum limit on the size to which audio sub-blocks will be divided when rendering. |
| void | [enableLegacyMode](structjuce_1_1MPESynthesiserBase.html#a9d16aef2b5ae573b21387b13b1d9b246) (int pitchbendRange=2, [Range](classjuce_1_1Range.html)< int > channelRange=[Range](classjuce_1_1Range.html)< int >(1, 17)) |
|  | Puts the synthesiser into legacy mode. |
| bool | [isLegacyModeEnabled](structjuce_1_1MPESynthesiserBase.html#a35048bce287a8322bc7f48ae4286ccc1) () const noexcept |
|  | Returns true if the instrument is in legacy mode, false otherwise. |
| [Range](classjuce_1_1Range.html)< int > | [getLegacyModeChannelRange](structjuce_1_1MPESynthesiserBase.html#ac1cbff8d031374541deaf1058392197e) () const noexcept |
|  | Returns the range of MIDI channels (1-16) to be used for notes when in legacy mode. |
| void | [setLegacyModeChannelRange](structjuce_1_1MPESynthesiserBase.html#a9233a0a4c1614cd41c293dc9134e08bb) ([Range](classjuce_1_1Range.html)< int > channelRange) |
|  | Re-sets the range of MIDI channels (1-16) to be used for notes when in legacy mode. |
| int | [getLegacyModePitchbendRange](structjuce_1_1MPESynthesiserBase.html#a56ce5372eeb9186f1dbc89432488dd75) () const noexcept |
|  | Returns the pitchbend range in semitones (0-96) to be used for notes when in legacy mode. |
| void | [setLegacyModePitchbendRange](structjuce_1_1MPESynthesiserBase.html#a9a74b9066226e0a9096698dd9540d687) (int pitchbendRange) |
|  | Re-sets the pitchbend range in semitones (0-96) to be used for notes when in legacy mode. |
| void | [setPressureTrackingMode](structjuce_1_1MPESynthesiserBase.html#aad02cd6fcecee7541c376667286919d7) ([TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the pressure dimension. |
| void | [setPitchbendTrackingMode](structjuce_1_1MPESynthesiserBase.html#a0e8ae80805ceb7d0580a46295ebe5ec5) ([TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the pitchbend dimension. |
| void | [setTimbreTrackingMode](structjuce_1_1MPESynthesiserBase.html#aa2b073a25af1218f40cc6f722f100676) ([TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the timbre dimension. |
| Public Member Functions inherited from [juce::MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html) | |
| virtual | [~Listener](classjuce_1_1MPEInstrument_1_1Listener.html#ad5d729ba91c2a2d96795baeed4eeee35) ()=default |
|  | Destructor. |
| virtual void | [zoneLayoutChanged](classjuce_1_1MPEInstrument_1_1Listener.html#ade5ec4274aa141b1eedc710ad11c16d6) () |
|  | Implement this callback to be informed whenever the MPE zone layout or legacy mode settings of this instrument have been changed. |

|  |  |
| --- | --- |
| Protected Member Functions | |
| void | [noteAdded](#aa94c12534f6d21775e96b2615cbd3897) ([MPENote](structjuce_1_1MPENote.html) newNote) override |
|  | Attempts to start playing a new note. |
| void | [noteReleased](#a5962f5b1c0e73bc1096cd45d73844240) ([MPENote](structjuce_1_1MPENote.html) finishedNote) override |
|  | Stops playing a note. |
| void | [notePressureChanged](#a3dd1ac064d0be5b4c9e2dcd1ae76c4d8) ([MPENote](structjuce_1_1MPENote.html) changedNote) override |
|  | Will find any voice that is currently playing changedNote, update its currently playing note, and call its notePressureChanged method. |
| void | [notePitchbendChanged](#aefdc84189604e06600f0165f58e5a0d0) ([MPENote](structjuce_1_1MPENote.html) changedNote) override |
|  | Will find any voice that is currently playing changedNote, update its currently playing note, and call its notePitchbendChanged method. |
| void | [noteTimbreChanged](#a9dd54a8b0be8e788265589c725214aa2) ([MPENote](structjuce_1_1MPENote.html) changedNote) override |
|  | Will find any voice that is currently playing changedNote, update its currently playing note, and call its noteTimbreChanged method. |
| void | [noteKeyStateChanged](#ace4186271fcbf1d291e2eb0f71fc6db9) ([MPENote](structjuce_1_1MPENote.html) changedNote) override |
|  | Will find any voice that is currently playing changedNote, update its currently playing note, and call its noteKeyStateChanged method. |
| void | [renderNextSubBlock](#aed15921d855e867777ec99483111747a) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > &outputAudio, int startSample, int numSamples) override |
|  | This will simply call renderNextBlock for each currently active voice and fill the buffer with the sum. |
| void | [renderNextSubBlock](#af263fbd3f437ec997a6a34aab4fb885e) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< double > &outputAudio, int startSample, int numSamples) override |
|  | This will simply call renderNextBlock for each currently active voice and fill the buffer with the sum. |
| virtual [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* | [findFreeVoice](#a3744c82825ee834289f9c6306f948ee0) ([MPENote](structjuce_1_1MPENote.html) noteToFindVoiceFor, bool stealIfNoneAvailable) const |
|  | Searches through the voices to find one that's not currently playing, and which can play the given MPE note. |
| virtual [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* | [findVoiceToSteal](#a94593e32faf27c29140118753a3f1425) ([MPENote](structjuce_1_1MPENote.html) noteToStealVoiceFor=[MPENote](structjuce_1_1MPENote.html)()) const |
|  | Chooses a voice that is most suitable for being re-used to play a new note, or for being deleted by reduceNumVoices. |
| void | [startVoice](#a3a89733d998d3a16c3859be2e39faf4c) ([MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \*voice, [MPENote](structjuce_1_1MPENote.html) noteToStart) |
|  | Starts a specified voice and tells it to play a particular [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note."). |
| void | [stopVoice](#a2b7f768beb2f6556fc31e1782671f10b) ([MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \*voice, [MPENote](structjuce_1_1MPENote.html) noteToStop, bool allowTailOff) |
|  | Stops a given voice and tells it to stop playing a particular [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") (which should be the same note it is actually playing). |

|  |  |
| --- | --- |
| Protected Attributes | |
| [OwnedArray](classjuce_1_1OwnedArray.html)< [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) > | [voices](#a9b2985dc53ca23ff0a3a0d0eb02085ad) |
| [CriticalSection](classjuce_1_1CriticalSection.html) | [voicesLock](#a18f0f6549f8b539ad0eea31e98bc3291) |
| Protected Attributes inherited from [juce::MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html) | |
| [MPEInstrument](classjuce_1_1MPEInstrument.html) & | [instrument](structjuce_1_1MPESynthesiserBase.html#a84f23ca66f5563a94c32cfb375160ca9) |

|  |  |
| --- | --- |
| Additional Inherited Members | |
| Public Types inherited from [juce::MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html) | |
| using | [TrackingMode](structjuce_1_1MPESynthesiserBase.html#a5e70d7f065637eaf581015a3634639e3) = [MPEInstrument::TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) |

## Constructors and Destructors

## [◆](#a2204b3d513a4ee88002e459d83e0a9bb)MPESynthesiser() [1/2]

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::MPESynthesiser::MPESynthesiser | ( |  | ) |  |

Constructor.

You'll need to add some voices before it'll make any sound.

See also
:   [addVoice](#a77f6fce5c015b6928e558420272cd7b7 "Adds a new voice to the synth.")

## [◆](#a5999dbf0158ca06e13507298297085b0)MPESynthesiser() [2/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MPESynthesiser::MPESynthesiser | ( | [MPEInstrument](classjuce_1_1MPEInstrument.html) & | *instrumentToUse* | ) |  |

Constructor to pass to the synthesiser a custom [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.") object to handle the MPE note state, MIDI channel assignment etc.

(in case you need custom logic for this that goes beyond MIDI and MPE).

See also
:   [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html "Derive from this class to create a basic audio generator capable of MPE."), [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.")

## [◆](#a8f8762ff1f1444941225da1e07233a04)~MPESynthesiser()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MPESynthesiser::~MPESynthesiser | ( |  | ) |  | | override |

Destructor.

## Member Functions

## [◆](#a68f875666e7860cb6028a26a5e082c53)clearVoices()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::MPESynthesiser::clearVoices | ( |  | ) |  |

Deletes all voices.

## [◆](#a8389720065732003c77cf758eef7a158)getNumVoices()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPESynthesiser::getNumVoices | ( |  | ) | const | | inlinenoexcept |

Returns the number of voices that have been added.

References [voices](#a9b2985dc53ca23ff0a3a0d0eb02085ad).

## [◆](#ab6361d66db2e95cf109a066b60caf210)getVoice()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* juce::MPESynthesiser::getVoice | ( | int | *index* | ) | const |

Returns one of the voices that have been added.

## [◆](#a77f6fce5c015b6928e558420272cd7b7)addVoice()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiser::addVoice | ( | [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* | *newVoice* | ) |  |

Adds a new voice to the synth.

All the voices should be the same class of object and are treated equally.

The object passed in will be managed by the synthesiser, which will delete it later on when no longer needed. The caller should not retain a pointer to the voice.

## [◆](#a0e41581255301585eaad9acaf2e9b4f7)removeVoice()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiser::removeVoice | ( | int | *index* | ) |  |

Deletes one of the voices.

## [◆](#a13879357fb3128b95328002c9df26a0f)reduceNumVoices()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiser::reduceNumVoices | ( | int | *newNumVoices* | ) |  |

Reduces the number of voices to newNumVoices.

This will repeatedly call [findVoiceToSteal()](#a94593e32faf27c29140118753a3f1425 "Chooses a voice that is most suitable for being re-used to play a new note, or for being deleted by r...") and remove that voice, until the total number of voices equals newNumVoices. If newNumVoices is greater than or equal to the current number of voices, this method does nothing.

## [◆](#a50f010d0ed2f3fb54b85496faebae42c)turnOffAllVoices()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiser::turnOffAllVoices | ( | bool | *allowTailOff* | ) |  | | virtual |

Release all MPE notes and turn off all voices.

If allowTailOff is true, the voices will be allowed to fade out the notes gracefully (if they can do). If this is false, the notes will all be cut off immediately.

This method is meant to be called by the user, for example to implement a MIDI panic button in a synth.

## [◆](#a95ce30122ccf7166d089af28fc5afb5a)setVoiceStealingEnabled()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::setVoiceStealingEnabled | ( | bool | *shouldSteal* | ) |  | | inlinenoexcept |

If set to true, then the synth will try to take over an existing voice if it runs out and needs to play another note.

The value of this boolean is passed into [findFreeVoice()](#a3744c82825ee834289f9c6306f948ee0 "Searches through the voices to find one that's not currently playing, and which can play the given MP..."), so the result will depend on the implementation of this method.

## [◆](#a15a0d26a033bd71f43af409281bc902d)isVoiceStealingEnabled()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPESynthesiser::isVoiceStealingEnabled | ( |  | ) | const | | inlinenoexcept |

Returns true if note-stealing is enabled.

## [◆](#a37338f12920bd9736cf1d48845b22b9b)setCurrentPlaybackSampleRate()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::setCurrentPlaybackSampleRate | ( | double | *newRate* | ) |  | | overridevirtual |

Tells the synthesiser what the sample rate is for the audio it's being used to render.

This overrides the implementation in [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html "Derive from this class to create a basic audio generator capable of MPE."), to additionally propagate the new value to the voices so that they can use it to render the correct pitches.

Reimplemented from [juce::MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html#abaf66829bbad66ef19df5b570f6607b2).

## [◆](#af129bda4ca79cf8d181cf2309fc5a666)handleMidiEvent()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::handleMidiEvent | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & |  | ) |  | | overridevirtual |

Handle incoming MIDI events.

This method will be called automatically according to the MIDI data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output."), but you can also call it yourself to manually inject MIDI events.

This implementation forwards program change messages and non-MPE-related controller messages to handleProgramChange and handleController, respectively, and then simply calls through to [MPESynthesiserBase::handleMidiEvent](structjuce_1_1MPESynthesiserBase.html#af9a2140a2eee8dcd22acafec5769a8d8 "Handle incoming MIDI events (called from renderNextBlock).") to deal with MPE-related MIDI messages used for MPE notes, zones etc.

This method can be overridden further if you need to do custom MIDI handling on top of what is provided here.

Reimplemented from [juce::MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html#af9a2140a2eee8dcd22acafec5769a8d8).

## [◆](#af74182d5984cd54a02da75b757d308d1)handleController()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPESynthesiser::handleController | ( | int | , | |  |  | int | , | |  |  | int | ) | | inlinevirtual |

Callback for MIDI controller messages.

The default implementation provided here does nothing; override this method if you need custom MIDI controller handling on top of MPE.

This method will be called automatically according to the midi data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output.").

## [◆](#ae113c963526232970b556dff8a4039fc)handleProgramChange()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPESynthesiser::handleProgramChange | ( | int | , | |  |  | int | ) | | inlinevirtual |

Callback for MIDI program change messages.

The default implementation provided here does nothing; override this method if you need to handle those messages.

This method will be called automatically according to the midi data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output.").

## [◆](#aa94c12534f6d21775e96b2615cbd3897)noteAdded()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::noteAdded | ( | [MPENote](structjuce_1_1MPENote.html) | *newNote* | ) |  | | overrideprotectedvirtual |

Attempts to start playing a new note.

The default method here will find a free voice that is appropriate for playing the given [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note."), and use that voice to start playing the sound. If isNoteStealingEnabled returns true (set this by calling setNoteStealingEnabled), the synthesiser will use the voice stealing algorithm to find a free voice for the note (if no voices are free otherwise).

This method will be called automatically according to the midi data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output."). Do not call it yourself, otherwise the internal MPE note state will become inconsistent.

Reimplemented from [juce::MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html#a63e2c2d7f88bee4fffc6b2f30365cb48).

## [◆](#a5962f5b1c0e73bc1096cd45d73844240)noteReleased()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::noteReleased | ( | [MPENote](structjuce_1_1MPENote.html) | *finishedNote* | ) |  | | overrideprotectedvirtual |

Stops playing a note.

This will be called whenever an MPE note is released (either by a note-off message, or by a sustain/sostenuto pedal release for a note that already received a note-off), and should therefore stop playing.

This will find any voice that is currently playing finishedNote, turn its currently playing note off, and call its noteStopped callback.

This method will be called automatically according to the midi data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output."). Do not call it yourself, otherwise the internal MPE note state will become inconsistent.

Reimplemented from [juce::MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html#ab3f983244e7d3cb27cb8b527b9c0fd26).

## [◆](#a3dd1ac064d0be5b4c9e2dcd1ae76c4d8)notePressureChanged()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::notePressureChanged | ( | [MPENote](structjuce_1_1MPENote.html) | *changedNote* | ) |  | | overrideprotectedvirtual |

Will find any voice that is currently playing changedNote, update its currently playing note, and call its notePressureChanged method.

This method will be called automatically according to the midi data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output."). Do not call it yourself.

Reimplemented from [juce::MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html#a764202475f2c47f8c5c5b979b072f3ad).

## [◆](#aefdc84189604e06600f0165f58e5a0d0)notePitchbendChanged()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::notePitchbendChanged | ( | [MPENote](structjuce_1_1MPENote.html) | *changedNote* | ) |  | | overrideprotectedvirtual |

Will find any voice that is currently playing changedNote, update its currently playing note, and call its notePitchbendChanged method.

This method will be called automatically according to the midi data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output."). Do not call it yourself.

Reimplemented from [juce::MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html#a2ac3fabd7baa786437097aff946d1751).

## [◆](#a9dd54a8b0be8e788265589c725214aa2)noteTimbreChanged()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::noteTimbreChanged | ( | [MPENote](structjuce_1_1MPENote.html) | *changedNote* | ) |  | | overrideprotectedvirtual |

Will find any voice that is currently playing changedNote, update its currently playing note, and call its noteTimbreChanged method.

This method will be called automatically according to the midi data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output."). Do not call it yourself.

Reimplemented from [juce::MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html#a7f54597eb9d64dacea58fe6971602eea).

## [◆](#ace4186271fcbf1d291e2eb0f71fc6db9)noteKeyStateChanged()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MPESynthesiser::noteKeyStateChanged | ( | [MPENote](structjuce_1_1MPENote.html) | *changedNote* | ) |  | | overrideprotectedvirtual |

Will find any voice that is currently playing changedNote, update its currently playing note, and call its noteKeyStateChanged method.

This method will be called automatically according to the midi data passed into [renderNextBlock()](structjuce_1_1MPESynthesiserBase.html#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output."). Do not call it yourself.

Reimplemented from [juce::MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html#adefa59ff939c6a4561615e928d7a31c3).

## [◆](#aed15921d855e867777ec99483111747a)renderNextSubBlock() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MPESynthesiser::renderNextSubBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > & | *outputAudio*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | overrideprotectedvirtual |

This will simply call renderNextBlock for each currently active voice and fill the buffer with the sum.

Override this method if you need to do more work to render your audio.

Implements [juce::MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html#aedc2caf7b5961098435c661736db9111).

## [◆](#af263fbd3f437ec997a6a34aab4fb885e)renderNextSubBlock() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MPESynthesiser::renderNextSubBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< double > & | *outputAudio*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | overrideprotectedvirtual |

This will simply call renderNextBlock for each currently active voice and fill the buffer with the sum.

(double-precision version) Override this method if you need to do more work to render your audio.

Reimplemented from [juce::MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html#a5027d655c8cd653e84ac38ccc0c1106e).

## [◆](#a3744c82825ee834289f9c6306f948ee0)findFreeVoice()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* juce::MPESynthesiser::findFreeVoice | ( | [MPENote](structjuce_1_1MPENote.html) | *noteToFindVoiceFor*, | |  |  | bool | *stealIfNoneAvailable* ) const | | protectedvirtual |

Searches through the voices to find one that's not currently playing, and which can play the given MPE note.

If all voices are active and stealIfNoneAvailable is false, this returns a nullptr. If all voices are active and stealIfNoneAvailable is true, this will call [findVoiceToSteal()](#a94593e32faf27c29140118753a3f1425 "Chooses a voice that is most suitable for being re-used to play a new note, or for being deleted by r...") to find a voice.

If you need to find a free voice for something else than playing a note (e.g. for deleting it), you can pass an invalid (default-constructed) [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.").

## [◆](#a94593e32faf27c29140118753a3f1425)findVoiceToSteal()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* juce::MPESynthesiser::findVoiceToSteal | ( | [MPENote](structjuce_1_1MPENote.html) | *noteToStealVoiceFor* = [MPENote](structjuce_1_1MPENote.html)() | ) | const | | protectedvirtual |

Chooses a voice that is most suitable for being re-used to play a new note, or for being deleted by reduceNumVoices.

The default method will attempt to find the oldest voice that isn't the bottom or top note being played. If that's not suitable for your synth, you can override this method and do something more cunning instead.

If you pass a valid [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") for the optional argument, then the note number of that note will be taken into account for finding the ideal voice to steal. If you pass an invalid (default-constructed) [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") instead, this part of the algorithm will be ignored.

## [◆](#a3a89733d998d3a16c3859be2e39faf4c)startVoice()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MPESynthesiser::startVoice | ( | [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* | *voice*, | |  |  | [MPENote](structjuce_1_1MPENote.html) | *noteToStart* ) | | protected |

Starts a specified voice and tells it to play a particular [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.").

You should never need to call this, it's called internally by [MPESynthesiserBase::instrument](structjuce_1_1MPESynthesiserBase.html#a84f23ca66f5563a94c32cfb375160ca9) via the noteStarted callback, but is protected in case it's useful for some custom subclasses.

## [◆](#a2b7f768beb2f6556fc31e1782671f10b)stopVoice()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MPESynthesiser::stopVoice | ( | [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) \* | *voice*, | |  |  | [MPENote](structjuce_1_1MPENote.html) | *noteToStop*, | |  |  | bool | *allowTailOff* ) | | protected |

Stops a given voice and tells it to stop playing a particular [MPENote](structjuce_1_1MPENote.html "This struct represents a playing MPE note.") (which should be the same note it is actually playing).

You should never need to call this, it's called internally by [MPESynthesiserBase::instrument](structjuce_1_1MPESynthesiserBase.html#a84f23ca66f5563a94c32cfb375160ca9) via the noteReleased callback, but is protected in case it's useful for some custom subclasses.

## Member Data Documentation

## [◆](#a9b2985dc53ca23ff0a3a0d0eb02085ad)voices

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [OwnedArray](classjuce_1_1OwnedArray.html)<[MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html)> juce::MPESynthesiser::voices | | protected |

Referenced by [getNumVoices()](#a8389720065732003c77cf758eef7a158).

## [◆](#a18f0f6549f8b539ad0eea31e98bc3291)voicesLock

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [CriticalSection](classjuce_1_1CriticalSection.html) juce::MPESynthesiser::voicesLock | | protected |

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