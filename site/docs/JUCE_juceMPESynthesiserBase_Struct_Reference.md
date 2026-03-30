- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[Protected Attributes](#pro-attribs) |
[List of all members](structjuce_1_1MPESynthesiserBase-members.html)

juce::MPESynthesiserBase Struct Referenceabstract

## Detailed Description

Derive from this class to create a basic audio generator capable of MPE.

Implement the callbacks of [MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html "Derive from this class to be informed about any changes in the MPE notes played by this instrument,...") (noteAdded, notePressureChanged etc.) to let your audio generator know that MPE notes were triggered, modulated, or released. What to do inside them, and how that influences your audio generator, is up to you!

This class uses an instance of [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.") internally to handle the MPE note state logic.

This class is a very low-level base class for an MPE instrument. If you need something more sophisticated, have a look at [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds."). This class extends [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html "Derive from this class to create a basic audio generator capable of MPE.") by adding the concept of voices that can play notes, a voice stealing algorithm, and much more.

See also
:   [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds."), [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.")

---

The documentation for this struct was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPESynthesiserBase.h](juce__MPESynthesiserBase_8h.html)

Inheritance diagram for juce::MPESynthesiserBase:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Types | |
| using | [TrackingMode](#a5e70d7f065637eaf581015a3634639e3) = [MPEInstrument::TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPESynthesiserBase](#af6ba9ae35f0a3d65f1cafa0c6acd646a) () |
|  | Constructor. |
|  | [MPESynthesiserBase](#a17df35d201ffd5136835a314fe81916d) ([MPEInstrument](classjuce_1_1MPEInstrument.html) &[instrument](#a84f23ca66f5563a94c32cfb375160ca9)) |
|  | Constructor. |
| [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) | [getZoneLayout](#a3d520bc41d8f2344397ca324ab032f7c) () const noexcept |
|  | Returns the synthesiser's internal MPE zone layout. |
| void | [setZoneLayout](#a554920a4c8877238adbc5353442dbd95) ([MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) newLayout) |
|  | Re-sets the synthesiser's internal MPE zone layout to the one passed in. |
| virtual void | [setCurrentPlaybackSampleRate](#abaf66829bbad66ef19df5b570f6607b2) (double sampleRate) |
|  | Tells the synthesiser what the sample rate is for the audio it's being used to render. |
| double | [getSampleRate](#ac83a703ed74d37fa716ffab61c169be1) () const noexcept |
|  | Returns the current target sample rate at which rendering is being done. |
| template<typename floatType> | |
| void | [renderNextBlock](#a543b87ae9c051565da6dc26c40c30360) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< floatType > &outputAudio, const [MidiBuffer](classjuce_1_1MidiBuffer.html) &inputMidi, int startSample, int numSamples) |
|  | Creates the next block of audio output. |
| virtual void | [handleMidiEvent](#af9a2140a2eee8dcd22acafec5769a8d8) (const [MidiMessage](classjuce_1_1MidiMessage.html) &) |
|  | Handle incoming MIDI events (called from renderNextBlock). |
| void | [setMinimumRenderingSubdivisionSize](#aebfe93ba9f10abf1f2a5e80debb92bd2) (int numSamples, bool shouldBeStrict=false) noexcept |
|  | Sets a minimum limit on the size to which audio sub-blocks will be divided when rendering. |
| void | [enableLegacyMode](#a9d16aef2b5ae573b21387b13b1d9b246) (int pitchbendRange=2, [Range](classjuce_1_1Range.html)< int > channelRange=[Range](classjuce_1_1Range.html)< int >(1, 17)) |
|  | Puts the synthesiser into legacy mode. |
| bool | [isLegacyModeEnabled](#a35048bce287a8322bc7f48ae4286ccc1) () const noexcept |
|  | Returns true if the instrument is in legacy mode, false otherwise. |
| [Range](classjuce_1_1Range.html)< int > | [getLegacyModeChannelRange](#ac1cbff8d031374541deaf1058392197e) () const noexcept |
|  | Returns the range of MIDI channels (1-16) to be used for notes when in legacy mode. |
| void | [setLegacyModeChannelRange](#a9233a0a4c1614cd41c293dc9134e08bb) ([Range](classjuce_1_1Range.html)< int > channelRange) |
|  | Re-sets the range of MIDI channels (1-16) to be used for notes when in legacy mode. |
| int | [getLegacyModePitchbendRange](#a56ce5372eeb9186f1dbc89432488dd75) () const noexcept |
|  | Returns the pitchbend range in semitones (0-96) to be used for notes when in legacy mode. |
| void | [setLegacyModePitchbendRange](#a9a74b9066226e0a9096698dd9540d687) (int pitchbendRange) |
|  | Re-sets the pitchbend range in semitones (0-96) to be used for notes when in legacy mode. |
| void | [setPressureTrackingMode](#aad02cd6fcecee7541c376667286919d7) ([TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the pressure dimension. |
| void | [setPitchbendTrackingMode](#a0e8ae80805ceb7d0580a46295ebe5ec5) ([TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the pitchbend dimension. |
| void | [setTimbreTrackingMode](#aa2b073a25af1218f40cc6f722f100676) ([TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) modeToUse) |
|  | Set the MPE tracking mode for the timbre dimension. |
| Public Member Functions inherited from [juce::MPEInstrument::Listener](classjuce_1_1MPEInstrument_1_1Listener.html) | |
| virtual | [~Listener](classjuce_1_1MPEInstrument_1_1Listener.html#ad5d729ba91c2a2d96795baeed4eeee35) ()=default |
|  | Destructor. |
| virtual void | [noteAdded](classjuce_1_1MPEInstrument_1_1Listener.html#a63e2c2d7f88bee4fffc6b2f30365cb48) ([MPENote](structjuce_1_1MPENote.html) newNote) |
|  | Implement this callback to be informed whenever a new expressive MIDI note is triggered. |
| virtual void | [notePressureChanged](classjuce_1_1MPEInstrument_1_1Listener.html#a764202475f2c47f8c5c5b979b072f3ad) ([MPENote](structjuce_1_1MPENote.html) changedNote) |
|  | Implement this callback to be informed whenever a currently playing MPE note's pressure value changes. |
| virtual void | [notePitchbendChanged](classjuce_1_1MPEInstrument_1_1Listener.html#a2ac3fabd7baa786437097aff946d1751) ([MPENote](structjuce_1_1MPENote.html) changedNote) |
|  | Implement this callback to be informed whenever a currently playing MPE note's pitchbend value changes. |
| virtual void | [noteTimbreChanged](classjuce_1_1MPEInstrument_1_1Listener.html#a7f54597eb9d64dacea58fe6971602eea) ([MPENote](structjuce_1_1MPENote.html) changedNote) |
|  | Implement this callback to be informed whenever a currently playing MPE note's timbre value changes. |
| virtual void | [noteKeyStateChanged](classjuce_1_1MPEInstrument_1_1Listener.html#adefa59ff939c6a4561615e928d7a31c3) ([MPENote](structjuce_1_1MPENote.html) changedNote) |
|  | Implement this callback to be informed whether a currently playing MPE note's key state (whether the key is down and/or the note is sustained) has changed. |
| virtual void | [noteReleased](classjuce_1_1MPEInstrument_1_1Listener.html#ab3f983244e7d3cb27cb8b527b9c0fd26) ([MPENote](structjuce_1_1MPENote.html) finishedNote) |
|  | Implement this callback to be informed whenever an MPE note is released (either by a note-off message, or by a sustain/sostenuto pedal release for a note that already received a note-off), and should therefore stop playing. |
| virtual void | [zoneLayoutChanged](classjuce_1_1MPEInstrument_1_1Listener.html#ade5ec4274aa141b1eedc710ad11c16d6) () |
|  | Implement this callback to be informed whenever the MPE zone layout or legacy mode settings of this instrument have been changed. |

|  |  |
| --- | --- |
| Protected Member Functions | |
| virtual void | [renderNextSubBlock](#aedc2caf7b5961098435c661736db9111) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > &outputAudio, int startSample, int numSamples)=0 |
|  | Implement this method to render your audio inside. |
| virtual void | [renderNextSubBlock](#a5027d655c8cd653e84ac38ccc0c1106e) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< double > &, int, int) |
|  | Implement this method if you want to render 64-bit audio as well; otherwise leave blank. |

|  |  |
| --- | --- |
| Protected Attributes | |
| [MPEInstrument](classjuce_1_1MPEInstrument.html) & | [instrument](#a84f23ca66f5563a94c32cfb375160ca9) |

## Member Typedef Documentation

## [◆](#a5e70d7f065637eaf581015a3634639e3)TrackingMode

|  |
| --- |
| using [juce::MPESynthesiserBase::TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) = [MPEInstrument::TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) |

## Constructors and Destructors

## [◆](#af6ba9ae35f0a3d65f1cafa0c6acd646a)MPESynthesiserBase() [1/2]

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::MPESynthesiserBase::MPESynthesiserBase | ( |  | ) |  |

Constructor.

## [◆](#a17df35d201ffd5136835a314fe81916d)MPESynthesiserBase() [2/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MPESynthesiserBase::MPESynthesiserBase | ( | [MPEInstrument](classjuce_1_1MPEInstrument.html) & | *instrument* | ) |  |

Constructor.

If you use this constructor, the synthesiser will use the provided instrument object to handle the MPE note state logic. This is useful if you want to use an instance of your own class derived from [MPEInstrument](classjuce_1_1MPEInstrument.html "This class represents an instrument handling MPE.") for the MPE logic.

References [instrument](#a84f23ca66f5563a94c32cfb375160ca9).

## Member Functions

## [◆](#a3d520bc41d8f2344397ca324ab032f7c)getZoneLayout()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) juce::MPESynthesiserBase::getZoneLayout | ( |  | ) | const | | noexcept |

Returns the synthesiser's internal MPE zone layout.

This happens by value, to enforce thread-safety and class invariants.

## [◆](#a554920a4c8877238adbc5353442dbd95)setZoneLayout()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiserBase::setZoneLayout | ( | [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) | *newLayout* | ) |  |

Re-sets the synthesiser's internal MPE zone layout to the one passed in.

As a side effect, this will discard all currently playing notes, call noteReleased for all of them, and disable legacy mode (if previously enabled).

References [setZoneLayout()](#a554920a4c8877238adbc5353442dbd95).

Referenced by [setZoneLayout()](#a554920a4c8877238adbc5353442dbd95).

## [◆](#abaf66829bbad66ef19df5b570f6607b2)setCurrentPlaybackSampleRate()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserBase::setCurrentPlaybackSampleRate | ( | double | *sampleRate* | ) |  | | virtual |

Tells the synthesiser what the sample rate is for the audio it's being used to render.

Reimplemented in [juce::MPESynthesiser](classjuce_1_1MPESynthesiser.html#a37338f12920bd9736cf1d48845b22b9b).

References [setCurrentPlaybackSampleRate()](#abaf66829bbad66ef19df5b570f6607b2).

Referenced by [setCurrentPlaybackSampleRate()](#abaf66829bbad66ef19df5b570f6607b2).

## [◆](#ac83a703ed74d37fa716ffab61c169be1)getSampleRate()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::MPESynthesiserBase::getSampleRate | ( |  | ) | const | | inlinenoexcept |

Returns the current target sample rate at which rendering is being done.

Subclasses may need to know this so that they can pitch things correctly.

References [getSampleRate()](#ac83a703ed74d37fa716ffab61c169be1).

Referenced by [getSampleRate()](#ac83a703ed74d37fa716ffab61c169be1).

## [◆](#a543b87ae9c051565da6dc26c40c30360)renderNextBlock()

template<typename floatType>

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MPESynthesiserBase::renderNextBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< floatType > & | *outputAudio*, |
|  |  | const [MidiBuffer](classjuce_1_1MidiBuffer.html) & | *inputMidi*, |
|  |  | int | *startSample*, |
|  |  | int | *numSamples* ) |

Creates the next block of audio output.

Call this to make sound. This will chop up the [AudioBuffer](classjuce_1_1AudioBuffer.html "A multi-channel buffer containing floating point audio samples.") into subBlock pieces separated by events in the MIDI buffer, and then call renderNextSubBlock on each one of them. In between you will get calls to noteAdded/Changed/Finished, where you can update parameters that depend on those notes to use for your audio rendering.

Parameters
:   |  |  |
    | --- | --- |
    | outputAudio | Buffer into which audio will be rendered |
    | inputMidi | MIDI events to process |
    | startSample | The first sample to process in both buffers |
    | numSamples | The number of samples to process |

## [◆](#af9a2140a2eee8dcd22acafec5769a8d8)handleMidiEvent()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::MPESynthesiserBase::handleMidiEvent | ( | const [MidiMessage](classjuce_1_1MidiMessage.html) & |  | ) |  | | virtual |

Handle incoming MIDI events (called from renderNextBlock).

The default implementation provided here simply forwards everything to [MPEInstrument::processNextMidiEvent](classjuce_1_1MPEInstrument.html#ac2eb7d961b3b02a9816dddd37a410f20 "Process a MIDI message and trigger the appropriate method calls (noteOn, noteOff etc...."), where it is used to update the MPE notes, zones etc. MIDI messages not relevant for MPE are ignored.

This method can be overridden if you need to do custom MIDI handling on top of MPE. The [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") class overrides this to implement callbacks for MIDI program changes and non-MPE-related MIDI controller messages.

Reimplemented in [juce::MPESynthesiser](classjuce_1_1MPESynthesiser.html#af129bda4ca79cf8d181cf2309fc5a666).

## [◆](#aebfe93ba9f10abf1f2a5e80debb92bd2)setMinimumRenderingSubdivisionSize()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MPESynthesiserBase::setMinimumRenderingSubdivisionSize | ( | int | *numSamples*, | |  |  | bool | *shouldBeStrict* = false ) | | noexcept |

Sets a minimum limit on the size to which audio sub-blocks will be divided when rendering.

When rendering, the audio blocks that are passed into [renderNextBlock()](#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output.") will be split up into smaller blocks that lie between all the incoming midi messages, and it is these smaller sub-blocks that are rendered with multiple calls to renderVoices().

Obviously in a pathological case where there are midi messages on every sample, then renderVoices() could be called once per sample and lead to poor performance, so this setting allows you to set a lower limit on the block size.

The default setting is 32, which means that midi messages are accurate to about < 1ms accuracy, which is probably fine for most purposes, but you may want to increase or decrease this value for your synth.

If shouldBeStrict is true, the audio sub-blocks will strictly never be smaller than numSamples.

If shouldBeStrict is false (default), the first audio sub-block in the buffer is allowed to be smaller, to make sure that the first MIDI event in a buffer will always be sample-accurate (this can sometimes help to avoid quantisation or phasing issues).

## [◆](#a9d16aef2b5ae573b21387b13b1d9b246)enableLegacyMode()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::MPESynthesiserBase::enableLegacyMode | ( | int | *pitchbendRange* = 2, |
|  |  | [Range](classjuce_1_1Range.html)< int > | *channelRange* = [Range](classjuce_1_1Range.html)< int >(1, 17) ) |

Puts the synthesiser into legacy mode.

Parameters
:   |  |  |
    | --- | --- |
    | pitchbendRange | The note pitchbend range in semitones to use when in legacy mode. Must be between 0 and 96, otherwise behaviour is undefined. The default pitchbend range in legacy mode is +/- 2 semitones. |
    | channelRange | The range of MIDI channels to use for notes when in legacy mode. The default is to use all MIDI channels (1-16). |

To get out of legacy mode, set a new MPE zone layout using setZoneLayout.

References [enableLegacyMode()](#a9d16aef2b5ae573b21387b13b1d9b246).

Referenced by [enableLegacyMode()](#a9d16aef2b5ae573b21387b13b1d9b246).

## [◆](#a35048bce287a8322bc7f48ae4286ccc1)isLegacyModeEnabled()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPESynthesiserBase::isLegacyModeEnabled | ( |  | ) | const | | noexcept |

Returns true if the instrument is in legacy mode, false otherwise.

References [isLegacyModeEnabled()](#a35048bce287a8322bc7f48ae4286ccc1).

Referenced by [isLegacyModeEnabled()](#a35048bce287a8322bc7f48ae4286ccc1).

## [◆](#ac1cbff8d031374541deaf1058392197e)getLegacyModeChannelRange()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [Range](classjuce_1_1Range.html)< int > juce::MPESynthesiserBase::getLegacyModeChannelRange | ( |  | ) | const | | noexcept |

Returns the range of MIDI channels (1-16) to be used for notes when in legacy mode.

References [getLegacyModeChannelRange()](#ac1cbff8d031374541deaf1058392197e).

Referenced by [getLegacyModeChannelRange()](#ac1cbff8d031374541deaf1058392197e).

## [◆](#a9233a0a4c1614cd41c293dc9134e08bb)setLegacyModeChannelRange()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiserBase::setLegacyModeChannelRange | ( | [Range](classjuce_1_1Range.html)< int > | *channelRange* | ) |  |

Re-sets the range of MIDI channels (1-16) to be used for notes when in legacy mode.

References [setLegacyModeChannelRange()](#a9233a0a4c1614cd41c293dc9134e08bb).

Referenced by [setLegacyModeChannelRange()](#a9233a0a4c1614cd41c293dc9134e08bb).

## [◆](#a56ce5372eeb9186f1dbc89432488dd75)getLegacyModePitchbendRange()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPESynthesiserBase::getLegacyModePitchbendRange | ( |  | ) | const | | noexcept |

Returns the pitchbend range in semitones (0-96) to be used for notes when in legacy mode.

References [getLegacyModePitchbendRange()](#a56ce5372eeb9186f1dbc89432488dd75).

Referenced by [getLegacyModePitchbendRange()](#a56ce5372eeb9186f1dbc89432488dd75).

## [◆](#a9a74b9066226e0a9096698dd9540d687)setLegacyModePitchbendRange()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiserBase::setLegacyModePitchbendRange | ( | int | *pitchbendRange* | ) |  |

Re-sets the pitchbend range in semitones (0-96) to be used for notes when in legacy mode.

References [setLegacyModePitchbendRange()](#a9a74b9066226e0a9096698dd9540d687).

Referenced by [setLegacyModePitchbendRange()](#a9a74b9066226e0a9096698dd9540d687).

## [◆](#aad02cd6fcecee7541c376667286919d7)setPressureTrackingMode()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiserBase::setPressureTrackingMode | ( | [TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) | *modeToUse* | ) |  |

Set the MPE tracking mode for the pressure dimension.

References [setPressureTrackingMode()](#aad02cd6fcecee7541c376667286919d7).

Referenced by [setPressureTrackingMode()](#aad02cd6fcecee7541c376667286919d7).

## [◆](#a0e8ae80805ceb7d0580a46295ebe5ec5)setPitchbendTrackingMode()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiserBase::setPitchbendTrackingMode | ( | [TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) | *modeToUse* | ) |  |

Set the MPE tracking mode for the pitchbend dimension.

References [setPitchbendTrackingMode()](#a0e8ae80805ceb7d0580a46295ebe5ec5).

Referenced by [setPitchbendTrackingMode()](#a0e8ae80805ceb7d0580a46295ebe5ec5).

## [◆](#aa2b073a25af1218f40cc6f722f100676)setTimbreTrackingMode()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::MPESynthesiserBase::setTimbreTrackingMode | ( | [TrackingMode](classjuce_1_1MPEInstrument.html#a3e3e8997098ca246968b07d8d00420f5) | *modeToUse* | ) |  |

Set the MPE tracking mode for the timbre dimension.

References [setTimbreTrackingMode()](#aa2b073a25af1218f40cc6f722f100676).

Referenced by [setTimbreTrackingMode()](#aa2b073a25af1218f40cc6f722f100676).

## [◆](#aedc2caf7b5961098435c661736db9111)renderNextSubBlock() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPESynthesiserBase::renderNextSubBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > & | *outputAudio*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | protectedpure virtual |

Implement this method to render your audio inside.

See also
:   [renderNextBlock](#a543b87ae9c051565da6dc26c40c30360 "Creates the next block of audio output.")

Implemented in [juce::MPESynthesiser](classjuce_1_1MPESynthesiser.html#aed15921d855e867777ec99483111747a).

References [renderNextSubBlock()](#aedc2caf7b5961098435c661736db9111).

Referenced by [renderNextSubBlock()](#a5027d655c8cd653e84ac38ccc0c1106e), and [renderNextSubBlock()](#aedc2caf7b5961098435c661736db9111).

## [◆](#a5027d655c8cd653e84ac38ccc0c1106e)renderNextSubBlock() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::MPESynthesiserBase::renderNextSubBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< double > & | , | |  |  | int | , | |  |  | int | ) | | inlineprotectedvirtual |

Implement this method if you want to render 64-bit audio as well; otherwise leave blank.

Reimplemented in [juce::MPESynthesiser](classjuce_1_1MPESynthesiser.html#af263fbd3f437ec997a6a34aab4fb885e).

References [renderNextSubBlock()](#aedc2caf7b5961098435c661736db9111).

## Member Data Documentation

## [◆](#a84f23ca66f5563a94c32cfb375160ca9)instrument

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [MPEInstrument](classjuce_1_1MPEInstrument.html)& juce::MPESynthesiserBase::instrument | | protected |

Referenced by [MPESynthesiserBase()](#a17df35d201ffd5136835a314fe81916d).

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