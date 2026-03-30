- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiMessage](classjuce_1_1MidiMessage.html)

[Classes](#nested-classes) |
[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[Static Public Member Functions](#pub-static-methods) |
[List of all members](classjuce_1_1MidiMessage-members.html)

juce::MidiMessage Class Reference

## Detailed Description

Encapsulates a MIDI message.

See also
:   [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html "A sequence of timestamped midi messages."), [MidiOutput](classjuce_1_1MidiOutput.html "Represents a midi output device using the old bytestream format."), [MidiInput](classjuce_1_1MidiInput.html "Represents a midi input device using the old bytestream format.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiMessage.h](juce__MidiMessage_8h.html)

|  |  |
| --- | --- |
| Classes | |
| struct | [VariableLengthValue](structjuce_1_1MidiMessage_1_1VariableLengthValue.html) |
|  | Holds information about a variable-length value which was parsed from a stream of bytes. [More...](structjuce_1_1MidiMessage_1_1VariableLengthValue.html#details) |

|  |  |
| --- | --- |
| Public Types | |
| enum | [SmpteTimecodeType](#ae4f511de7c3b7dce9536239442ba2ef7) { [fps24](#ae4f511de7c3b7dce9536239442ba2ef7a0992b4e37a2b8fe4bb0cb900759b8a03) = 0 , [fps25](#ae4f511de7c3b7dce9536239442ba2ef7ad6e4e9509a2a1ebe1cd5a7a009944b90) = 1 , [fps30drop](#ae4f511de7c3b7dce9536239442ba2ef7a6fdb55995cc6f2d1f67ef6e7cfe102ea) = 2 , [fps30](#ae4f511de7c3b7dce9536239442ba2ef7a1ae746fc7e1d2e0053aa2930b47635c1) = 3 } |
|  | SMPTE timecode types. [More...](#ae4f511de7c3b7dce9536239442ba2ef7) |
| enum | [MidiMachineControlCommand](#a827fd0caac6fb3b99e1b8a0746b34710) {     [mmc\_stop](#a827fd0caac6fb3b99e1b8a0746b34710aa746acc3d5c95ef0dcbb04f35a7cca59) = 1 , [mmc\_play](#a827fd0caac6fb3b99e1b8a0746b34710a65113c5fca3eddbd5abf44da7c7f6432) = 2 , [mmc\_deferredplay](#a827fd0caac6fb3b99e1b8a0746b34710af75b611fc4305d9019a2b0ccbe4d991d) = 3 , [mmc\_fastforward](#a827fd0caac6fb3b99e1b8a0746b34710ad6437d7bcc30f41f9b8db7c1a2912b31) = 4 ,     [mmc\_rewind](#a827fd0caac6fb3b99e1b8a0746b34710a3faa409084b4892bc55c80c18e971aec) = 5 , [mmc\_recordStart](#a827fd0caac6fb3b99e1b8a0746b34710aa981e56afd5b9595f4775982b2c2b4bc) = 6 , [mmc\_recordStop](#a827fd0caac6fb3b99e1b8a0746b34710afa1ad980fd6140e47dce1bb0eea274e8) = 7 , [mmc\_pause](#a827fd0caac6fb3b99e1b8a0746b34710af879ee2a98d31eee20ac4c94786615b3) = 9   } |
|  | Types of MMC command. [More...](#a827fd0caac6fb3b99e1b8a0746b34710) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) (int byte1, int byte2, int byte3, double timeStamp=0) noexcept |
|  | Creates a 3-byte short midi message. |
|  | [MidiMessage](#ab44547c2489a627207433c8102dab867) (int byte1, int byte2, double timeStamp=0) noexcept |
|  | Creates a 2-byte short midi message. |
|  | [MidiMessage](#af468c32e0cd7a8b0708aa8b73f21e66a) (int byte1, double timeStamp=0) noexcept |
|  | Creates a 1-byte short midi message. |
| template<typename... Data> | |
|  | [MidiMessage](#a078bcafea45b4473a80e28613ea765ed) (int byte1, int byte2, int byte3, Data... otherBytes) |
|  | Creates a midi message from a list of bytes. |
|  | [MidiMessage](#a1ee32320abf65e5f88ee696574d3197c) (const void \*data, int numBytes, double timeStamp=0) |
|  | Creates a midi message from a block of data. |
|  | [MidiMessage](#a5cb3638ed825e00d8f19f101274e08b0) (const void \*data, int maxBytesToUse, int &numBytesUsed, [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) lastStatusByte, double timeStamp=0, bool sysexHasEmbeddedLength=true) |
|  | Reads the next midi message from some data. |
|  | [MidiMessage](#aae65c72a6f6a37ae2a2ff032c1ec6922) () noexcept |
|  | Creates an empty sysex message. |
|  | [MidiMessage](#a20ac7667ae0e21752cfdef1bf30fa09e) (const MidiMessage &) |
|  | Creates a copy of another midi message. |
|  | [MidiMessage](#ac637fba25f3cdbf46f4fc00e7cea23f4) (const MidiMessage &, double newTimeStamp) |
|  | Creates a copy of another midi message, with a different timestamp. |
|  | [~MidiMessage](#a091692187735d8c8085252a03bc3d481) () noexcept |
|  | Destructor. |
| [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) & | [operator=](#a9f2e70666a62b47d6c3bbe544af071f6) (const [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) &other) |
|  | Copies this message from another one. |
|  | [MidiMessage](#abf723a2cad414d6a74babfd5eb624bef) (MidiMessage &&) noexcept |
|  | Move constructor. |
| [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) & | [operator=](#a0e0c00c81b74660bf6f139947f38a908) ([MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) &&) noexcept |
|  | Move assignment operator. |
| const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* | [getRawData](#a342af0844e52f1b734d3a607653a00bb) () const noexcept |
|  | Returns a pointer to the raw midi data. |
| int | [getRawDataSize](#af68a867e8490d11cf5fa9a49ed53cb03) () const noexcept |
|  | Returns the number of bytes of data in the message. |
| [String](classjuce_1_1String.html) | [getDescription](#a0ad753ac74f9c62bcd5c5f54566f1e39) () const |
|  | Returns a human-readable description of the midi message as a string, for example "Note On C#3 Velocity 120 Channel 1". |
| double | [getTimeStamp](#a7454ee4d4cd3bbd3fa250348bd4e0b4e) () const noexcept |
|  | Returns the timestamp associated with this message. |
| void | [setTimeStamp](#ad1aa4558d961fa317c934cf436a78953) (double newTimestamp) noexcept |
|  | Changes the message's associated timestamp. |
| void | [addToTimeStamp](#ad04e841a8e7e32568d73921b275c7a80) (double delta) noexcept |
|  | Adds a value to the message's timestamp. |
| [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [withTimeStamp](#afa81336c7bce6d336377e97d35de1b57) (double newTimestamp) const |
|  | Return a copy of this message with a new timestamp. |
| int | [getChannel](#a1bbefa2b40921e18b8993e8758f26d5f) () const noexcept |
|  | Returns the midi channel associated with the message. |
| bool | [isForChannel](#a4b5c2aaf3ba1b7003454bcddb5bd5c3e) (int channelNumber) const noexcept |
|  | Returns true if the message applies to the given midi channel. |
| void | [setChannel](#ae8953d7766e1fc51610799459969f771) (int newChannelNumber) noexcept |
|  | Changes the message's midi channel. |
| bool | [isSysEx](#adf6685340de55b045f8e75eee3323ab5) () const noexcept |
|  | Returns true if this is a system-exclusive message. |
| const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* | [getSysExData](#a0a0e76a26e09e1ae5991e74a951ba145) () const noexcept |
|  | Returns a pointer to the sysex data inside the message. |
| int | [getSysExDataSize](#a306cdb226b20563e4b45df8c65517118) () const noexcept |
|  | Returns the size of the sysex data. |
| [Span](classjuce_1_1Span.html)< const std::byte > | [getSysExDataSpan](#a4c552dcd4752705e34c2a53ff7e7c5ff) () const noexcept |
|  | Returns a span that bounds the sysex body bytes contained in this message. |
| bool | [isNoteOn](#a12a0000658f2924995dacabce0c31571) (bool returnTrueForVelocity0=false) const noexcept |
|  | Returns true if this message is a 'key-down' event. |
| bool | [isNoteOff](#a4e9b9f99d57e6b4bea9f0d7538a2d52b) (bool returnTrueForNoteOnVelocity0=true) const noexcept |
|  | Returns true if this message is a 'key-up' event. |
| bool | [isNoteOnOrOff](#ab7c24ff24b168b3133d76dfd4b627fe9) () const noexcept |
|  | Returns true if this message is a 'key-down' or 'key-up' event. |
| int | [getNoteNumber](#a69fea01cb28a1d91d74a9b98ee0e7ed2) () const noexcept |
|  | Returns the midi note number for note-on and note-off messages. |
| void | [setNoteNumber](#a128d1b9139abb1cfba05255e26ed2ea9) (int newNoteNumber) noexcept |
|  | Changes the midi note number of a note-on or note-off message. |
| [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) | [getVelocity](#ad280122024a3a2ff4d18ee068775b964) () const noexcept |
|  | Returns the velocity of a note-on or note-off message. |
| float | [getFloatVelocity](#a1696e000b8e72e307067688e8041af70) () const noexcept |
|  | Returns the velocity of a note-on or note-off message. |
| void | [setVelocity](#a362c4f23699cc3ae132547140ed64248) (float newVelocity) noexcept |
|  | Changes the velocity of a note-on or note-off message. |
| void | [multiplyVelocity](#a14a9c304bcd7af6c77ff3ad540eb6557) (float scaleFactor) noexcept |
|  | Multiplies the velocity of a note-on or note-off message by a given amount. |
| bool | [isSustainPedalOn](#a5ecf50a18d466b0ddcc7df248133f28b) () const noexcept |
|  | Returns true if this message is a 'sustain pedal down' controller message. |
| bool | [isSustainPedalOff](#af2bc94e53f4e44656515df3214374101) () const noexcept |
|  | Returns true if this message is a 'sustain pedal up' controller message. |
| bool | [isSostenutoPedalOn](#a66ee0f28a3ba4b17ef602c609dd24eb7) () const noexcept |
|  | Returns true if this message is a 'sostenuto pedal down' controller message. |
| bool | [isSostenutoPedalOff](#a7e20b5597dd6418ac80e6ccff9d7ffe4) () const noexcept |
|  | Returns true if this message is a 'sostenuto pedal up' controller message. |
| bool | [isSoftPedalOn](#a3b38c1c9f695e170bf327e02fd681ead) () const noexcept |
|  | Returns true if this message is a 'soft pedal down' controller message. |
| bool | [isSoftPedalOff](#a987dbaf7794b00247ee0cb65914cec5b) () const noexcept |
|  | Returns true if this message is a 'soft pedal up' controller message. |
| bool | [isProgramChange](#a367da7ea3c084e8cfcd7326852937e91) () const noexcept |
|  | Returns true if the message is a program (patch) change message. |
| int | [getProgramChangeNumber](#a6f7c39926ae2516d91c15febf28b8271) () const noexcept |
|  | Returns the new program number of a program change message. |
| bool | [isPitchWheel](#a572bf69e17b15ab23e38a2925c549cd3) () const noexcept |
|  | Returns true if the message is a pitch-wheel move. |
| int | [getPitchWheelValue](#afba9e2792f384f17d0575cae3b187f62) () const noexcept |
|  | Returns the pitch wheel position from a pitch-wheel move message. |
| bool | [isAftertouch](#a127c56bce975d7e6945e81cf4fe64785) () const noexcept |
|  | Returns true if the message is an aftertouch event. |
| int | [getAfterTouchValue](#aa949b1b10c8a6707590be538e3a9978e) () const noexcept |
|  | Returns the amount of aftertouch from an aftertouch messages. |
| bool | [isChannelPressure](#adabee059226be1985496a0600ccbec93) () const noexcept |
|  | Returns true if the message is a channel-pressure change event. |
| int | [getChannelPressureValue](#a4644b1b4cade54893c2d0cd26f207a88) () const noexcept |
|  | Returns the pressure from a channel pressure change message. |
| bool | [isController](#a36c7ec09c09bdfe733a4a358dc3fd2d1) () const noexcept |
|  | Returns true if this is a midi controller message. |
| int | [getControllerNumber](#a40a5378853e6ea2cb567f0c9d31083f4) () const noexcept |
|  | Returns the controller number of a controller message. |
| int | [getControllerValue](#ab9ea385dfd4c3dc441f44d438e77dce1) () const noexcept |
|  | Returns the controller value from a controller message. |
| bool | [isControllerOfType](#a8c55565138c058b5362985174d7ce2f9) (int controllerType) const noexcept |
|  | Returns true if this message is a controller message and if it has the specified controller type. |
| bool | [isAllNotesOff](#abfbfa17638c9ee5c505125a99e9b4c2f) () const noexcept |
|  | Checks whether this message is an all-notes-off message. |
| bool | [isAllSoundOff](#a3accca9b9056b8e5a9c0856d1477446e) () const noexcept |
|  | Checks whether this message is an all-sound-off message. |
| bool | [isResetAllControllers](#a95fbfbd9b4b9316ccde5024ac8230df4) () const noexcept |
|  | Checks whether this message is a reset all controllers message. |
| bool | [isMetaEvent](#ad17b8b75dcbcf97ed332e33639ced74a) () const noexcept |
|  | Returns true if this event is a meta-event. |
| int | [getMetaEventType](#a3648dbd7e5ec1eae5ba3753a133a5eed) () const noexcept |
|  | Returns a meta-event's type number. |
| const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* | [getMetaEventData](#a520311ab558fa6fe0dadff6829243f2e) () const noexcept |
|  | Returns a pointer to the data in a meta-event. |
| int | [getMetaEventLength](#a9919f84e1636d582ae4787da494cdbe0) () const noexcept |
|  | Returns the length of the data for a meta-event. |
| bool | [isTrackMetaEvent](#a005e4e4b9aad895724c143812c4240f7) () const noexcept |
|  | Returns true if this is a 'track' meta-event. |
| bool | [isEndOfTrackMetaEvent](#ab6563e54ed6890e4aefba360817dcc69) () const noexcept |
|  | Returns true if this is an 'end-of-track' meta-event. |
| bool | [isTrackNameEvent](#a45e605236e4bec644e16b2c0f2dddf16) () const noexcept |
|  | Returns true if this is an 'track name' meta-event. |
| bool | [isTextMetaEvent](#a3546058a4ee9998ae4e5f6f0e562a7a2) () const noexcept |
|  | Returns true if this is a 'text' meta-event. |
| [String](classjuce_1_1String.html) | [getTextFromTextMetaEvent](#ae4a26662368033f59ac4cdd2a46a99e7) () const |
|  | Returns the text from a text meta-event. |
| bool | [isTempoMetaEvent](#a8db4f0cfe41565bbf6d7ae19cad0b12c) () const noexcept |
|  | Returns true if this is a 'tempo' meta-event. |
| double | [getTempoMetaEventTickLength](#ab2f051d28e74ffd9a078b52bffa0eb10) (short timeFormat) const noexcept |
|  | Returns the tick length from a tempo meta-event. |
| double | [getTempoSecondsPerQuarterNote](#aa0b622f8fc4ebe5ae5cf1b72c757a42e) () const noexcept |
|  | Calculates the seconds-per-quarter-note from a tempo meta-event. |
| bool | [isTimeSignatureMetaEvent](#a85d7be242b059a446f33eb3f17b500d9) () const noexcept |
|  | Returns true if this is a 'time-signature' meta-event. |
| void | [getTimeSignatureInfo](#a3831918f31ff5cdc94bfc2ca1b6ae989) (int &numerator, int &denominator) const noexcept |
|  | Returns the time-signature values from a time-signature meta-event. |
| bool | [isKeySignatureMetaEvent](#a54c3bb162c7dc94c2c43828d70e5c4fa) () const noexcept |
|  | Returns true if this is a 'key-signature' meta-event. |
| int | [getKeySignatureNumberOfSharpsOrFlats](#a13528bfce58e14b85eaabd13bc300cd3) () const noexcept |
|  | Returns the key from a key-signature meta-event. |
| bool | [isKeySignatureMajorKey](#acdb69f762e171077eb46e1348c67cefb) () const noexcept |
|  | Returns true if this key-signature event is major, or false if it's minor. |
| bool | [isMidiChannelMetaEvent](#ace345decebe6b5286ee6378da6d645a8) () const noexcept |
|  | Returns true if this is a 'channel' meta-event. |
| int | [getMidiChannelMetaEventChannel](#a814803b2d89ae0d99e76fe5c4df55e68) () const noexcept |
|  | Returns the channel number from a channel meta-event. |
| bool | [isActiveSense](#aa0087c36b7d59efe3ee2923ce3e6e838) () const noexcept |
|  | Returns true if this is an active-sense message. |
| bool | [isMidiStart](#a427cb157e1b3a282a9c75bb57f14dd72) () const noexcept |
|  | Returns true if this is a midi start event. |
| bool | [isMidiContinue](#a62481147f46da4a6592e2d974d4071e6) () const noexcept |
|  | Returns true if this is a midi continue event. |
| bool | [isMidiStop](#a9ef4356478c2330ec5e7f7048f85e6c9) () const noexcept |
|  | Returns true if this is a midi stop event. |
| bool | [isMidiClock](#ae33155a670be4239833460454e24ba90) () const noexcept |
|  | Returns true if this is a midi clock event. |
| bool | [isSongPositionPointer](#aedfaa7a13a99d2d4a749c086dba2a3c0) () const noexcept |
|  | Returns true if this is a song-position-pointer message. |
| int | [getSongPositionPointerMidiBeat](#a1423ba1e087072a4cf201b32c5060879) () const noexcept |
|  | Returns the midi beat-number of a song-position-pointer message. |
| bool | [isQuarterFrame](#a326343b64716898e56a509a993a0a1be) () const noexcept |
|  | Returns true if this is a quarter-frame midi timecode message. |
| int | [getQuarterFrameSequenceNumber](#a2bb0938ce440833d973553ceae29bbba) () const noexcept |
|  | Returns the sequence number of a quarter-frame midi timecode message. |
| int | [getQuarterFrameValue](#a430b240f1c66406ed67357510a9972e4) () const noexcept |
|  | Returns the value from a quarter-frame message. |
| bool | [isFullFrame](#ab1c50865f2b122fc0961e57a3b130441) () const noexcept |
|  | Returns true if this is a full-frame midi timecode message. |
| void | [getFullFrameParameters](#a166fd945e6dd5e34f6138b8442f8492f) (int &hours, int &minutes, int &seconds, int &frames, [SmpteTimecodeType](#ae4f511de7c3b7dce9536239442ba2ef7) &timecodeType) const noexcept |
|  | Extracts the timecode information from a full-frame midi timecode message. |
| bool | [isMidiMachineControlMessage](#a186df7c0426c848566c22d2741354448) () const noexcept |
|  | Checks whether this is an MMC message. |
| [MidiMachineControlCommand](#a827fd0caac6fb3b99e1b8a0746b34710) | [getMidiMachineControlCommand](#a9077b47b505cde7690bb70e01a9e380e) () const noexcept |
|  | For an MMC message, this returns its type. |
| bool | [isMidiMachineControlGoto](#ac9e3f8c17f6c7fd4549b0eba0a8fcbf1) (int &hours, int &minutes, int &seconds, int &frames) const noexcept |
|  | Checks whether this is an MMC "goto" message. |
| [Span](classjuce_1_1Span.html)< const std::byte > | [asSpan](#a7113a4d7eaa9c6f68145e9c548ebe12e) () const & |
| [Span](classjuce_1_1Span.html)< const std::byte > | [asSpan](#ab1229b8cad1a4191641480d879bb3b29) () const &&=delete |

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [noteOn](#aa65700722ff07e27593887c07858b873) (int channel, int noteNumber, float velocity) noexcept |
|  | Creates a key-down message (using a floating-point velocity). |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [noteOn](#abc9ab2a252d25ec90c4fa97eea96922d) (int channel, int noteNumber, [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) velocity) noexcept |
|  | Creates a key-down message (using an integer velocity). |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [noteOff](#a5d7d6c18423a75a166ba7765d5860b04) (int channel, int noteNumber, float velocity) noexcept |
|  | Creates a key-up message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [noteOff](#a3eec8303fffd00a09d2481e9a18c8fc7) (int channel, int noteNumber, [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) velocity) noexcept |
|  | Creates a key-up message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [noteOff](#ad15371ad3d326de61bd53e80e4d03832) (int channel, int noteNumber) noexcept |
|  | Creates a key-up message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [programChange](#a25d6eb7f5e6c4f7580ee1ef12026da55) (int channel, int programNumber) noexcept |
|  | Creates a program-change message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [pitchWheel](#a2e9fe2410b267b3c61f2a67458a30789) (int channel, int position) noexcept |
|  | Creates a pitch-wheel move message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [aftertouchChange](#a02d92615dc5ab48a72f9406fff432588) (int channel, int noteNumber, int aftertouchAmount) noexcept |
|  | Creates an aftertouch message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [channelPressureChange](#af69e18491a714d17d88925c1c79e37ef) (int channel, int pressure) noexcept |
|  | Creates a channel-pressure change event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [controllerEvent](#a2f5d7273b66f1b411fefc5bf673f3957) (int channel, int controllerType, int value) noexcept |
|  | Creates a controller message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [allNotesOff](#adb9829b5a02736eaf1f6366e5d4a0c63) (int channel) noexcept |
|  | Creates an all-notes-off message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [allSoundOff](#ace052a5cf741f29cbd6ddd58c7cd3c94) (int channel) noexcept |
|  | Creates an all-sound-off message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [allControllersOff](#a6d337de799eeb203041700b1783b9ed0) (int channel) noexcept |
|  | Creates an all-controllers-off message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [endOfTrack](#ae4258d6ed495a113d76b2610eb6b012c) () noexcept |
|  | Creates an end-of-track meta-event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [textMetaEvent](#add12ba920f1d288c5e9c6650f15b651f) (int type, [StringRef](classjuce_1_1StringRef.html) text) |
|  | Creates a text meta-event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [tempoMetaEvent](#a1aae428dcccbb9077dd40e5e3f1b6e51) (int microsecondsPerQuarterNote) noexcept |
|  | Creates a tempo meta-event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [timeSignatureMetaEvent](#af727c3418275593bc0cacb2b057d3b73) (int numerator, int denominator) |
|  | Creates a time-signature meta-event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [keySignatureMetaEvent](#a191dd2b17e04661d9779bdf45965eed7) (int numberOfSharpsOrFlats, bool isMinorKey) |
|  | Creates a key-signature meta-event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [midiChannelMetaEvent](#acec67cc2d1e330b46719bb4b22606569) (int channel) noexcept |
|  | Creates a midi channel meta-event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [midiStart](#af89ad05f0562453ed15d76db16788097) () noexcept |
|  | Creates a midi start event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [midiContinue](#a7ebfdc969b7e059d88e62978cec782bc) () noexcept |
|  | Creates a midi continue event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [midiStop](#a4663b840cc984c4c0f1b3bbf9e113e6c) () noexcept |
|  | Creates a midi stop event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [midiClock](#a5bda1ba145a266e439365d74ce2e3190) () noexcept |
|  | Creates a midi clock event. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [songPositionPointer](#ac971b76733734a435384577051b38a1e) (int positionInMidiBeats) noexcept |
|  | Creates a song-position-pointer message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [quarterFrame](#aa58619e69c049ef54f18d31caa0554a8) (int sequenceNumber, int value) noexcept |
|  | Creates a quarter-frame MTC message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [fullFrame](#acefcfb9b039fd09010bdd59c80143386) (int hours, int minutes, int seconds, int frames, [SmpteTimecodeType](#ae4f511de7c3b7dce9536239442ba2ef7) timecodeType) |
|  | Creates a full-frame MTC message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [midiMachineControlCommand](#a8647905920db847be446405479c95310) ([MidiMachineControlCommand](#a827fd0caac6fb3b99e1b8a0746b34710) [command](juce__UnityPluginInterface_8h.html#a485dc2a0e5ed7da3d9f826367b36ee55a6440030ae8284cee96c1c88b356c45a7)) |
|  | Creates an MMC message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [midiMachineControlGoto](#a0d691287f2aea97725dfad230b60ef6e) (int hours, int minutes, int seconds, int frames) |
|  | Creates an MMC "goto" message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [masterVolume](#a3748485df288b590fe5269eae32a1bd4) (float volume) |
|  | Creates a master-volume change message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [createSysExMessage](#a00b1dade992cfb6598c98bf6f385b1e0) (const void \*sysexData, int dataSize) |
|  | Creates a system-exclusive message. |
| static [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) | [createSysExMessage](#a3d87448932300e02be216c8ede4acb93) ([Span](classjuce_1_1Span.html)< const std::byte > data) |
|  | Creates a system-exclusive message. |
| static [VariableLengthValue](structjuce_1_1MidiMessage_1_1VariableLengthValue.html) | [readVariableLengthValue](#a25d90aec9d4db00504dcd9fa36a2508d) (const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \*data, int maxBytesToUse) noexcept |
|  | Reads a midi variable-length integer, with protection against buffer overflow. |
| static int | [getMessageLengthFromFirstByte](#a4e388587e0ecd786d001b639f120ba80) ([uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) firstByte) noexcept |
|  | Based on the first byte of a short midi message, this uses a lookup table to return the message length (either 1, 2, or 3 bytes). |
| static [String](classjuce_1_1String.html) | [getMidiNoteName](#a2ae516172e20a83b865e9c133042d888) (int noteNumber, bool useSharps, bool includeOctaveNumber, int octaveNumForMiddleC) |
|  | Returns the name of a midi note number. |
| static double | [getMidiNoteInHertz](#a49d28bac4b4bf8939bf80328689cff8b) (int noteNumber, double frequencyOfA=440.0) noexcept |
|  | Returns the frequency of a midi note number. |
| static bool | [isMidiNoteBlack](#ab2d442206904a91b0f4af0efa42c578c) (int noteNumber) noexcept |
|  | Returns true if the given midi note number is a black key. |
| static const char \* | [getGMInstrumentName](#a23027bf8953700f81989df8fba4b5536) (int midiInstrumentNumber) |
|  | Returns the standard name of a GM instrument, or nullptr if unknown for this index. |
| static const char \* | [getGMInstrumentBankName](#a5035d32211f418b0ac67818060fdd7fa) (int midiBankNumber) |
|  | Returns the name of a bank of GM instruments, or nullptr if unknown for this bank number. |
| static const char \* | [getRhythmInstrumentName](#a66e72c6dd60f626b7cba25591bd08f20) (int midiNoteNumber) |
|  | Returns the standard name of a channel 10 percussion sound, or nullptr if unknown for this note number. |
| static const char \* | [getControllerName](#aa9a8d7fd68c515aabfe02209a8c89320) (int controllerNumber) |
|  | Returns the name of a controller type number, or nullptr if unknown for this controller number. |
| static [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) | [floatValueToMidiByte](#a988c2a4e10c64e623f17e5e1ed3af551) (float valueBetween0and1) noexcept |
|  | Converts a floating-point value between 0 and 1 to a MIDI 7-bit value between 0 and 127. |
| static [uint16](namespacejuce.html#a271a58626ca6e9b8c4e0e6d70f4f197b) | [pitchbendToPitchwheelPos](#a926cb483a0b251daeaed4d80e93569a0) (float pitchbendInSemitones, float pitchbendRangeInSemitones) noexcept |
|  | Converts a pitchbend value in semitones to a MIDI 14-bit pitchwheel position value. |

## Member Enums

## [◆](#ae4f511de7c3b7dce9536239442ba2ef7)SmpteTimecodeType

|  |
| --- |
| enum [juce::MidiMessage::SmpteTimecodeType](#ae4f511de7c3b7dce9536239442ba2ef7) |

SMPTE timecode types.

Used by the [getFullFrameParameters()](#a166fd945e6dd5e34f6138b8442f8492f "Extracts the timecode information from a full-frame midi timecode message.") and [fullFrame()](#acefcfb9b039fd09010bdd59c80143386 "Creates a full-frame MTC message.") methods.

| Enumerator | |
| --- | --- |
| fps24 |  |
| fps25 |  |
| fps30drop |  |
| fps30 |  |

## [◆](#a827fd0caac6fb3b99e1b8a0746b34710)MidiMachineControlCommand

|  |
| --- |
| enum [juce::MidiMessage::MidiMachineControlCommand](#a827fd0caac6fb3b99e1b8a0746b34710) |

Types of MMC command.

See also
:   [isMidiMachineControlMessage](#a186df7c0426c848566c22d2741354448 "Checks whether this is an MMC message."), [getMidiMachineControlCommand](#a9077b47b505cde7690bb70e01a9e380e "For an MMC message, this returns its type."), [midiMachineControlCommand](#a8647905920db847be446405479c95310 "Creates an MMC message.")

| Enumerator | |
| --- | --- |
| mmc\_stop |  |
| mmc\_play |  |
| mmc\_deferredplay |  |
| mmc\_fastforward |  |
| mmc\_rewind |  |
| mmc\_recordStart |  |
| mmc\_recordStop |  |
| mmc\_pause |  |

## Constructors and Destructors

## [◆](#a76181bf4b333da6b0b3e0b9f5c32e354)MidiMessage() [1/10]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::MidiMessage::MidiMessage | ( | int | *byte1*, | |  |  | int | *byte2*, | |  |  | int | *byte3*, | |  |  | double | *timeStamp* = 0 ) | | noexcept |

Creates a 3-byte short midi message.

Parameters
:   |  |  |
    | --- | --- |
    | byte1 | message byte 1 |
    | byte2 | message byte 2 |
    | byte3 | message byte 3 |
    | timeStamp | the time to give the midi message - this value doesn't use any particular units, so will be application-specific |

Referenced by [aftertouchChange()](#a02d92615dc5ab48a72f9406fff432588), [allControllersOff()](#a6d337de799eeb203041700b1783b9ed0), [allNotesOff()](#adb9829b5a02736eaf1f6366e5d4a0c63), [allSoundOff()](#ace052a5cf741f29cbd6ddd58c7cd3c94), [channelPressureChange()](#af69e18491a714d17d88925c1c79e37ef), [controllerEvent()](#a2f5d7273b66f1b411fefc5bf673f3957), [createSysExMessage()](#a00b1dade992cfb6598c98bf6f385b1e0), [createSysExMessage()](#a3d87448932300e02be216c8ede4acb93), [endOfTrack()](#ae4258d6ed495a113d76b2610eb6b012c), [fullFrame()](#acefcfb9b039fd09010bdd59c80143386), [keySignatureMetaEvent()](#a191dd2b17e04661d9779bdf45965eed7), [masterVolume()](#a3748485df288b590fe5269eae32a1bd4), [midiChannelMetaEvent()](#acec67cc2d1e330b46719bb4b22606569), [midiClock()](#a5bda1ba145a266e439365d74ce2e3190), [midiContinue()](#a7ebfdc969b7e059d88e62978cec782bc), [midiMachineControlCommand()](#a8647905920db847be446405479c95310), [midiMachineControlGoto()](#a0d691287f2aea97725dfad230b60ef6e), [MidiMessage()](#a20ac7667ae0e21752cfdef1bf30fa09e), [MidiMessage()](#ac637fba25f3cdbf46f4fc00e7cea23f4), [MidiMessage()](#af468c32e0cd7a8b0708aa8b73f21e66a), [MidiMessage()](#ab44547c2489a627207433c8102dab867), [MidiMessage()](#a078bcafea45b4473a80e28613ea765ed), [MidiMessage()](#abf723a2cad414d6a74babfd5eb624bef), [midiStart()](#af89ad05f0562453ed15d76db16788097), [midiStop()](#a4663b840cc984c4c0f1b3bbf9e113e6c), [noteOff()](#ad15371ad3d326de61bd53e80e4d03832), [noteOff()](#a5d7d6c18423a75a166ba7765d5860b04), [noteOff()](#a3eec8303fffd00a09d2481e9a18c8fc7), [noteOn()](#aa65700722ff07e27593887c07858b873), [noteOn()](#abc9ab2a252d25ec90c4fa97eea96922d), [operator=()](#a9f2e70666a62b47d6c3bbe544af071f6), [operator=()](#a0e0c00c81b74660bf6f139947f38a908), [pitchWheel()](#a2e9fe2410b267b3c61f2a67458a30789), [programChange()](#a25d6eb7f5e6c4f7580ee1ef12026da55), [quarterFrame()](#aa58619e69c049ef54f18d31caa0554a8), [songPositionPointer()](#ac971b76733734a435384577051b38a1e), [tempoMetaEvent()](#a1aae428dcccbb9077dd40e5e3f1b6e51), [textMetaEvent()](#add12ba920f1d288c5e9c6650f15b651f), [timeSignatureMetaEvent()](#af727c3418275593bc0cacb2b057d3b73), [withTimeStamp()](#afa81336c7bce6d336377e97d35de1b57), and [~MidiMessage()](#a091692187735d8c8085252a03bc3d481).

## [◆](#ab44547c2489a627207433c8102dab867)MidiMessage() [2/10]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::MidiMessage::MidiMessage | ( | int | *byte1*, | |  |  | int | *byte2*, | |  |  | double | *timeStamp* = 0 ) | | noexcept |

Creates a 2-byte short midi message.

Parameters
:   |  |  |
    | --- | --- |
    | byte1 | message byte 1 |
    | byte2 | message byte 2 |
    | timeStamp | the time to give the midi message - this value doesn't use any particular units, so will be application-specific |

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#af468c32e0cd7a8b0708aa8b73f21e66a)MidiMessage() [3/10]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::MidiMessage::MidiMessage | ( | int | *byte1*, | |  |  | double | *timeStamp* = 0 ) | | noexcept |

Creates a 1-byte short midi message.

Parameters
:   |  |  |
    | --- | --- |
    | byte1 | message byte 1 |
    | timeStamp | the time to give the midi message - this value doesn't use any particular units, so will be application-specific |

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#a078bcafea45b4473a80e28613ea765ed)MidiMessage() [4/10]

template<typename... Data>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::MidiMessage::MidiMessage | ( | int | *byte1*, | |  |  | int | *byte2*, | |  |  | int | *byte3*, | |  |  | Data... | *otherBytes* ) | | inline |

Creates a midi message from a list of bytes.

References [getMessageLengthFromFirstByte()](#a4e388587e0ecd786d001b639f120ba80), [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#a1ee32320abf65e5f88ee696574d3197c)MidiMessage() [5/10]

|  |  |  |  |
| --- | --- | --- | --- |
| juce::MidiMessage::MidiMessage | ( | const void \* | *data*, |
|  |  | int | *numBytes*, |
|  |  | double | *timeStamp* = 0 ) |

Creates a midi message from a block of data.

## [◆](#a5cb3638ed825e00d8f19f101274e08b0)MidiMessage() [6/10]

|  |  |  |  |
| --- | --- | --- | --- |
| juce::MidiMessage::MidiMessage | ( | const void \* | *data*, |
|  |  | int | *maxBytesToUse*, |
|  |  | int & | *numBytesUsed*, |
|  |  | [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) | *lastStatusByte*, |
|  |  | double | *timeStamp* = 0, |
|  |  | bool | *sysexHasEmbeddedLength* = true ) |

Reads the next midi message from some data.

This will read as many bytes from a data stream as it needs to make a complete message, and will return the number of bytes it used. This lets you read a sequence of midi messages from a file or stream.

Parameters
:   |  |  |
    | --- | --- |
    | data | the data to read from |
    | maxBytesToUse | the maximum number of bytes it's allowed to read |
    | numBytesUsed | returns the number of bytes that were actually needed |
    | lastStatusByte | in a sequence of midi messages, the initial byte can be dropped from a message if it's the same as the first byte of the previous message, so this lets you supply the byte to use if the first byte of the message has in fact been dropped. |
    | timeStamp | the time to give the midi message - this value doesn't use any particular units, so will be application-specific |
    | sysexHasEmbeddedLength | when reading sysexes, this flag indicates whether to expect the data to begin with a variable-length field indicating its size |

## [◆](#aae65c72a6f6a37ae2a2ff032c1ec6922)MidiMessage() [7/10]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MidiMessage::MidiMessage | ( |  | ) |  | | noexcept |

Creates an empty sysex message.

Since the [MidiMessage](classjuce_1_1MidiMessage.html "Encapsulates a MIDI message.") has to contain a valid message, this default constructor just initialises it with an empty sysex message.

## [◆](#a20ac7667ae0e21752cfdef1bf30fa09e)MidiMessage() [8/10]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::MidiMessage::MidiMessage | ( | const MidiMessage & |  | ) |  |

Creates a copy of another midi message.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#ac637fba25f3cdbf46f4fc00e7cea23f4)MidiMessage() [9/10]

|  |  |  |  |
| --- | --- | --- | --- |
| juce::MidiMessage::MidiMessage | ( | const MidiMessage & | , |
|  |  | double | *newTimeStamp* ) |

Creates a copy of another midi message, with a different timestamp.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#a091692187735d8c8085252a03bc3d481)~MidiMessage()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MidiMessage::~MidiMessage | ( |  | ) |  | | noexcept |

Destructor.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#abf723a2cad414d6a74babfd5eb624bef)MidiMessage() [10/10]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::MidiMessage::MidiMessage | ( | MidiMessage && |  | ) |  | | noexcept |

Move constructor.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## Member Functions

## [◆](#a9f2e70666a62b47d6c3bbe544af071f6)operator=() [1/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) & juce::MidiMessage::operator= | ( | const [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) & | *other* | ) |  |

Copies this message from another one.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#a0e0c00c81b74660bf6f139947f38a908)operator=() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) & juce::MidiMessage::operator= | ( | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) && |  | ) |  | | noexcept |

Move assignment operator.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#a342af0844e52f1b734d3a607653a00bb)getRawData()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* juce::MidiMessage::getRawData | ( |  | ) | const | | inlinenoexcept |

Returns a pointer to the raw midi data.

See also
:   [getRawDataSize](#af68a867e8490d11cf5fa9a49ed53cb03 "Returns the number of bytes of data in the message.")

References [getRawData()](#a342af0844e52f1b734d3a607653a00bb).

Referenced by [asSpan()](#a7113a4d7eaa9c6f68145e9c548ebe12e), and [getRawData()](#a342af0844e52f1b734d3a607653a00bb).

## [◆](#af68a867e8490d11cf5fa9a49ed53cb03)getRawDataSize()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getRawDataSize | ( |  | ) | const | | inlinenoexcept |

Returns the number of bytes of data in the message.

See also
:   [getRawData](#a342af0844e52f1b734d3a607653a00bb "Returns a pointer to the raw midi data.")

Referenced by [asSpan()](#a7113a4d7eaa9c6f68145e9c548ebe12e).

## [◆](#a0ad753ac74f9c62bcd5c5f54566f1e39)getDescription()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [String](classjuce_1_1String.html) juce::MidiMessage::getDescription | ( |  | ) | const |

Returns a human-readable description of the midi message as a string, for example "Note On C#3 Velocity 120 Channel 1".

## [◆](#a7454ee4d4cd3bbd3fa250348bd4e0b4e)getTimeStamp()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::MidiMessage::getTimeStamp | ( |  | ) | const | | inlinenoexcept |

Returns the timestamp associated with this message.

The exact meaning of this time and its units will vary, as messages are used in a variety of different contexts.

If you're getting the message from a midi file, this could be a time in seconds, or a number of ticks - see [MidiFile::convertTimestampTicksToSeconds()](classjuce_1_1MidiFile.html#a10758042527b3ce6454e499d1f182c27 "Converts the timestamp of all the midi events from midi ticks to seconds.").

If the message is being used in a [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events."), it might indicate the number of audio samples from the start of the buffer.

If the message was created by a [MidiInput](classjuce_1_1MidiInput.html "Represents a midi input device using the old bytestream format."), see [MidiInputCallback::handleIncomingMidiMessage()](classjuce_1_1MidiInputCallback.html#a9a183a476fa55e72cba8274699c3b618 "Receives an incoming message.") for details of the way that it initialises this value.

See also
:   [setTimeStamp](#ad1aa4558d961fa317c934cf436a78953 "Changes the message's associated timestamp."), [addToTimeStamp](#ad04e841a8e7e32568d73921b275c7a80 "Adds a value to the message's timestamp.")

## [◆](#ad1aa4558d961fa317c934cf436a78953)setTimeStamp()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiMessage::setTimeStamp | ( | double | *newTimestamp* | ) |  | | inlinenoexcept |

Changes the message's associated timestamp.

The units for the timestamp will be application-specific - see the notes for [getTimeStamp()](#a7454ee4d4cd3bbd3fa250348bd4e0b4e "Returns the timestamp associated with this message.").

See also
:   [addToTimeStamp](#ad04e841a8e7e32568d73921b275c7a80 "Adds a value to the message's timestamp."), [getTimeStamp](#a7454ee4d4cd3bbd3fa250348bd4e0b4e "Returns the timestamp associated with this message.")

## [◆](#ad04e841a8e7e32568d73921b275c7a80)addToTimeStamp()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiMessage::addToTimeStamp | ( | double | *delta* | ) |  | | inlinenoexcept |

Adds a value to the message's timestamp.

The units for the timestamp will be application-specific.

## [◆](#afa81336c7bce6d336377e97d35de1b57)withTimeStamp()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::withTimeStamp | ( | double | *newTimestamp* | ) | const |

Return a copy of this message with a new timestamp.

The units for the timestamp will be application-specific - see the notes for [getTimeStamp()](#a7454ee4d4cd3bbd3fa250348bd4e0b4e "Returns the timestamp associated with this message.").

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#a1bbefa2b40921e18b8993e8758f26d5f)getChannel()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getChannel | ( |  | ) | const | | noexcept |

Returns the midi channel associated with the message.

Returns
:   a value 1 to 16 if the message has a channel, or 0 if it hasn't (e.g. if it's a sysex)

See also
:   [isForChannel](#a4b5c2aaf3ba1b7003454bcddb5bd5c3e "Returns true if the message applies to the given midi channel."), [setChannel](#ae8953d7766e1fc51610799459969f771 "Changes the message's midi channel.")

## [◆](#a4b5c2aaf3ba1b7003454bcddb5bd5c3e)isForChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isForChannel | ( | int | *channelNumber* | ) | const | | noexcept |

Returns true if the message applies to the given midi channel.

Parameters
:   |  |  |
    | --- | --- |
    | channelNumber | the channel number to look for, in the range 1 to 16 |

See also
:   [getChannel](#a1bbefa2b40921e18b8993e8758f26d5f "Returns the midi channel associated with the message."), [setChannel](#ae8953d7766e1fc51610799459969f771 "Changes the message's midi channel.")

References [isForChannel()](#a4b5c2aaf3ba1b7003454bcddb5bd5c3e).

Referenced by [isForChannel()](#a4b5c2aaf3ba1b7003454bcddb5bd5c3e).

## [◆](#ae8953d7766e1fc51610799459969f771)setChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiMessage::setChannel | ( | int | *newChannelNumber* | ) |  | | noexcept |

Changes the message's midi channel.

This won't do anything for non-channel messages like sysexes.

Parameters
:   |  |  |
    | --- | --- |
    | newChannelNumber | the channel number to change it to, in the range 1 to 16 |

References [setChannel()](#ae8953d7766e1fc51610799459969f771).

Referenced by [setChannel()](#ae8953d7766e1fc51610799459969f771).

## [◆](#adf6685340de55b045f8e75eee3323ab5)isSysEx()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isSysEx | ( |  | ) | const | | noexcept |

Returns true if this is a system-exclusive message.

References [isSysEx()](#adf6685340de55b045f8e75eee3323ab5).

Referenced by [isSysEx()](#adf6685340de55b045f8e75eee3323ab5).

## [◆](#a0a0e76a26e09e1ae5991e74a951ba145)getSysExData()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* juce::MidiMessage::getSysExData | ( |  | ) | const | | noexcept |

Returns a pointer to the sysex data inside the message.

If this event isn't a sysex event, it'll return 0.

See also
:   [getSysExDataSize](#a306cdb226b20563e4b45df8c65517118 "Returns the size of the sysex data.")

References [getSysExData()](#a0a0e76a26e09e1ae5991e74a951ba145).

Referenced by [getSysExData()](#a0a0e76a26e09e1ae5991e74a951ba145), and [getSysExDataSpan()](#a4c552dcd4752705e34c2a53ff7e7c5ff).

## [◆](#a306cdb226b20563e4b45df8c65517118)getSysExDataSize()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getSysExDataSize | ( |  | ) | const | | noexcept |

Returns the size of the sysex data.

This value excludes the 0xf0 header byte and the 0xf7 at the end.

See also
:   [getSysExData](#a0a0e76a26e09e1ae5991e74a951ba145 "Returns a pointer to the sysex data inside the message.")

References [getSysExDataSize()](#a306cdb226b20563e4b45df8c65517118).

Referenced by [getSysExDataSize()](#a306cdb226b20563e4b45df8c65517118), and [getSysExDataSpan()](#a4c552dcd4752705e34c2a53ff7e7c5ff).

## [◆](#a4c552dcd4752705e34c2a53ff7e7c5ff)getSysExDataSpan()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [Span](classjuce_1_1Span.html)< const std::byte > juce::MidiMessage::getSysExDataSpan | ( |  | ) | const | | inlinenoexcept |

Returns a span that bounds the sysex body bytes contained in this message.

References [getSysExData()](#a0a0e76a26e09e1ae5991e74a951ba145), [getSysExDataSize()](#a306cdb226b20563e4b45df8c65517118), and [getSysExDataSpan()](#a4c552dcd4752705e34c2a53ff7e7c5ff).

Referenced by [getSysExDataSpan()](#a4c552dcd4752705e34c2a53ff7e7c5ff).

## [◆](#a12a0000658f2924995dacabce0c31571)isNoteOn()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isNoteOn | ( | bool | *returnTrueForVelocity0* = false | ) | const | | noexcept |

Returns true if this message is a 'key-down' event.

Parameters
:   |  |  |
    | --- | --- |
    | returnTrueForVelocity0 | if true, then if this event is a note-on with velocity 0, it will still be considered to be a note-on and the method will return true. If returnTrueForVelocity0 is false, then if this is a note-on event with velocity 0, it'll be regarded as a note-off, and the method will return false |

See also
:   [isNoteOff](#a4e9b9f99d57e6b4bea9f0d7538a2d52b "Returns true if this message is a 'key-up' event."), [getNoteNumber](#a69fea01cb28a1d91d74a9b98ee0e7ed2 "Returns the midi note number for note-on and note-off messages."), [getVelocity](#ad280122024a3a2ff4d18ee068775b964 "Returns the velocity of a note-on or note-off message."), [noteOn](#aa65700722ff07e27593887c07858b873 "Creates a key-down message (using a floating-point velocity).")

## [◆](#aa65700722ff07e27593887c07858b873)noteOn() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::noteOn | ( | int | *channel*, | |  |  | int | *noteNumber*, | |  |  | float | *velocity* ) | | staticnoexcept |

Creates a key-down message (using a floating-point velocity).

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | noteNumber | the key number, 0 to 127 |
    | velocity | in the range 0 to 1.0 |

See also
:   [isNoteOn](#a12a0000658f2924995dacabce0c31571 "Returns true if this message is a 'key-down' event.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [noteOn()](#aa65700722ff07e27593887c07858b873).

Referenced by [noteOn()](#aa65700722ff07e27593887c07858b873), and [noteOn()](#abc9ab2a252d25ec90c4fa97eea96922d).

## [◆](#abc9ab2a252d25ec90c4fa97eea96922d)noteOn() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::noteOn | ( | int | *channel*, | |  |  | int | *noteNumber*, | |  |  | [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) | *velocity* ) | | staticnoexcept |

Creates a key-down message (using an integer velocity).

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | noteNumber | the key number, 0 to 127 |
    | velocity | in the range 0 to 127 |

See also
:   [isNoteOn](#a12a0000658f2924995dacabce0c31571 "Returns true if this message is a 'key-down' event.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [noteOn()](#aa65700722ff07e27593887c07858b873).

## [◆](#a4e9b9f99d57e6b4bea9f0d7538a2d52b)isNoteOff()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isNoteOff | ( | bool | *returnTrueForNoteOnVelocity0* = true | ) | const | | noexcept |

Returns true if this message is a 'key-up' event.

If returnTrueForNoteOnVelocity0 is true, then his will also return true for a note-on event with a velocity of 0.

See also
:   [isNoteOn](#a12a0000658f2924995dacabce0c31571 "Returns true if this message is a 'key-down' event."), [getNoteNumber](#a69fea01cb28a1d91d74a9b98ee0e7ed2 "Returns the midi note number for note-on and note-off messages."), [getVelocity](#ad280122024a3a2ff4d18ee068775b964 "Returns the velocity of a note-on or note-off message."), [noteOff](#a5d7d6c18423a75a166ba7765d5860b04 "Creates a key-up message.")

References [isNoteOff()](#a4e9b9f99d57e6b4bea9f0d7538a2d52b).

Referenced by [isNoteOff()](#a4e9b9f99d57e6b4bea9f0d7538a2d52b).

## [◆](#a5d7d6c18423a75a166ba7765d5860b04)noteOff() [1/3]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::noteOff | ( | int | *channel*, | |  |  | int | *noteNumber*, | |  |  | float | *velocity* ) | | staticnoexcept |

Creates a key-up message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | noteNumber | the key number, 0 to 127 |
    | velocity | in the range 0 to 1.0 |

See also
:   [isNoteOff](#a4e9b9f99d57e6b4bea9f0d7538a2d52b "Returns true if this message is a 'key-up' event.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [noteOff()](#a5d7d6c18423a75a166ba7765d5860b04).

Referenced by [noteOff()](#ad15371ad3d326de61bd53e80e4d03832), [noteOff()](#a5d7d6c18423a75a166ba7765d5860b04), and [noteOff()](#a3eec8303fffd00a09d2481e9a18c8fc7).

## [◆](#a3eec8303fffd00a09d2481e9a18c8fc7)noteOff() [2/3]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::noteOff | ( | int | *channel*, | |  |  | int | *noteNumber*, | |  |  | [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) | *velocity* ) | | staticnoexcept |

Creates a key-up message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | noteNumber | the key number, 0 to 127 |
    | velocity | in the range 0 to 127 |

See also
:   [isNoteOff](#a4e9b9f99d57e6b4bea9f0d7538a2d52b "Returns true if this message is a 'key-up' event.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [noteOff()](#a5d7d6c18423a75a166ba7765d5860b04).

## [◆](#ad15371ad3d326de61bd53e80e4d03832)noteOff() [3/3]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::noteOff | ( | int | *channel*, | |  |  | int | *noteNumber* ) | | staticnoexcept |

Creates a key-up message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | noteNumber | the key number, 0 to 127 |

See also
:   [isNoteOff](#a4e9b9f99d57e6b4bea9f0d7538a2d52b "Returns true if this message is a 'key-up' event.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [noteOff()](#a5d7d6c18423a75a166ba7765d5860b04).

## [◆](#ab7c24ff24b168b3133d76dfd4b627fe9)isNoteOnOrOff()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isNoteOnOrOff | ( |  | ) | const | | noexcept |

Returns true if this message is a 'key-down' or 'key-up' event.

See also
:   [isNoteOn](#a12a0000658f2924995dacabce0c31571 "Returns true if this message is a 'key-down' event."), [isNoteOff](#a4e9b9f99d57e6b4bea9f0d7538a2d52b "Returns true if this message is a 'key-up' event.")

References [isNoteOnOrOff()](#ab7c24ff24b168b3133d76dfd4b627fe9).

Referenced by [isNoteOnOrOff()](#ab7c24ff24b168b3133d76dfd4b627fe9).

## [◆](#a69fea01cb28a1d91d74a9b98ee0e7ed2)getNoteNumber()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getNoteNumber | ( |  | ) | const | | noexcept |

Returns the midi note number for note-on and note-off messages.

If the message isn't a note-on or off, the value returned is undefined.

See also
:   [isNoteOff](#a4e9b9f99d57e6b4bea9f0d7538a2d52b "Returns true if this message is a 'key-up' event."), [getMidiNoteName](#a2ae516172e20a83b865e9c133042d888 "Returns the name of a midi note number."), [getMidiNoteInHertz](#a49d28bac4b4bf8939bf80328689cff8b "Returns the frequency of a midi note number."), [setNoteNumber](#a128d1b9139abb1cfba05255e26ed2ea9 "Changes the midi note number of a note-on or note-off message.")

References [getNoteNumber()](#a69fea01cb28a1d91d74a9b98ee0e7ed2).

Referenced by [getNoteNumber()](#a69fea01cb28a1d91d74a9b98ee0e7ed2).

## [◆](#a128d1b9139abb1cfba05255e26ed2ea9)setNoteNumber()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiMessage::setNoteNumber | ( | int | *newNoteNumber* | ) |  | | noexcept |

Changes the midi note number of a note-on or note-off message.

If the message isn't a note on or off, this will do nothing.

References [setNoteNumber()](#a128d1b9139abb1cfba05255e26ed2ea9).

Referenced by [setNoteNumber()](#a128d1b9139abb1cfba05255e26ed2ea9).

## [◆](#ad280122024a3a2ff4d18ee068775b964)getVelocity()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) juce::MidiMessage::getVelocity | ( |  | ) | const | | noexcept |

Returns the velocity of a note-on or note-off message.

The value returned will be in the range 0 to 127. If the message isn't a note-on or off event, it will return 0.

See also
:   [getFloatVelocity](#a1696e000b8e72e307067688e8041af70 "Returns the velocity of a note-on or note-off message.")

References [getVelocity()](#ad280122024a3a2ff4d18ee068775b964).

Referenced by [getVelocity()](#ad280122024a3a2ff4d18ee068775b964).

## [◆](#a1696e000b8e72e307067688e8041af70)getFloatVelocity()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | float juce::MidiMessage::getFloatVelocity | ( |  | ) | const | | noexcept |

Returns the velocity of a note-on or note-off message.

The value returned will be in the range 0 to 1.0 If the message isn't a note-on or off event, it will return 0.

See also
:   [getVelocity](#ad280122024a3a2ff4d18ee068775b964 "Returns the velocity of a note-on or note-off message."), [setVelocity](#a362c4f23699cc3ae132547140ed64248 "Changes the velocity of a note-on or note-off message.")

References [getFloatVelocity()](#a1696e000b8e72e307067688e8041af70).

Referenced by [getFloatVelocity()](#a1696e000b8e72e307067688e8041af70).

## [◆](#a362c4f23699cc3ae132547140ed64248)setVelocity()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiMessage::setVelocity | ( | float | *newVelocity* | ) |  | | noexcept |

Changes the velocity of a note-on or note-off message.

If the message isn't a note on or off, this will do nothing.

Parameters
:   |  |  |
    | --- | --- |
    | newVelocity | the new velocity, in the range 0 to 1.0 |

See also
:   [getFloatVelocity](#a1696e000b8e72e307067688e8041af70 "Returns the velocity of a note-on or note-off message."), [multiplyVelocity](#a14a9c304bcd7af6c77ff3ad540eb6557 "Multiplies the velocity of a note-on or note-off message by a given amount.")

References [setVelocity()](#a362c4f23699cc3ae132547140ed64248).

Referenced by [setVelocity()](#a362c4f23699cc3ae132547140ed64248).

## [◆](#a14a9c304bcd7af6c77ff3ad540eb6557)multiplyVelocity()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::MidiMessage::multiplyVelocity | ( | float | *scaleFactor* | ) |  | | noexcept |

Multiplies the velocity of a note-on or note-off message by a given amount.

If the message isn't a note on or off, this will do nothing.

Parameters
:   |  |  |
    | --- | --- |
    | scaleFactor | the value by which to multiply the velocity |

See also
:   [setVelocity](#a362c4f23699cc3ae132547140ed64248 "Changes the velocity of a note-on or note-off message.")

References [multiplyVelocity()](#a14a9c304bcd7af6c77ff3ad540eb6557).

Referenced by [multiplyVelocity()](#a14a9c304bcd7af6c77ff3ad540eb6557).

## [◆](#a5ecf50a18d466b0ddcc7df248133f28b)isSustainPedalOn()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isSustainPedalOn | ( |  | ) | const | | noexcept |

Returns true if this message is a 'sustain pedal down' controller message.

References [isSustainPedalOn()](#a5ecf50a18d466b0ddcc7df248133f28b).

Referenced by [isSustainPedalOn()](#a5ecf50a18d466b0ddcc7df248133f28b).

## [◆](#af2bc94e53f4e44656515df3214374101)isSustainPedalOff()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isSustainPedalOff | ( |  | ) | const | | noexcept |

Returns true if this message is a 'sustain pedal up' controller message.

References [isSustainPedalOff()](#af2bc94e53f4e44656515df3214374101).

Referenced by [isSustainPedalOff()](#af2bc94e53f4e44656515df3214374101).

## [◆](#a66ee0f28a3ba4b17ef602c609dd24eb7)isSostenutoPedalOn()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isSostenutoPedalOn | ( |  | ) | const | | noexcept |

Returns true if this message is a 'sostenuto pedal down' controller message.

References [isSostenutoPedalOn()](#a66ee0f28a3ba4b17ef602c609dd24eb7).

Referenced by [isSostenutoPedalOn()](#a66ee0f28a3ba4b17ef602c609dd24eb7).

## [◆](#a7e20b5597dd6418ac80e6ccff9d7ffe4)isSostenutoPedalOff()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isSostenutoPedalOff | ( |  | ) | const | | noexcept |

Returns true if this message is a 'sostenuto pedal up' controller message.

References [isSostenutoPedalOff()](#a7e20b5597dd6418ac80e6ccff9d7ffe4).

Referenced by [isSostenutoPedalOff()](#a7e20b5597dd6418ac80e6ccff9d7ffe4).

## [◆](#a3b38c1c9f695e170bf327e02fd681ead)isSoftPedalOn()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isSoftPedalOn | ( |  | ) | const | | noexcept |

Returns true if this message is a 'soft pedal down' controller message.

References [isSoftPedalOn()](#a3b38c1c9f695e170bf327e02fd681ead).

Referenced by [isSoftPedalOn()](#a3b38c1c9f695e170bf327e02fd681ead).

## [◆](#a987dbaf7794b00247ee0cb65914cec5b)isSoftPedalOff()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isSoftPedalOff | ( |  | ) | const | | noexcept |

Returns true if this message is a 'soft pedal up' controller message.

References [isSoftPedalOff()](#a987dbaf7794b00247ee0cb65914cec5b).

Referenced by [isSoftPedalOff()](#a987dbaf7794b00247ee0cb65914cec5b).

## [◆](#a367da7ea3c084e8cfcd7326852937e91)isProgramChange()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isProgramChange | ( |  | ) | const | | noexcept |

Returns true if the message is a program (patch) change message.

See also
:   [getProgramChangeNumber](#a6f7c39926ae2516d91c15febf28b8271 "Returns the new program number of a program change message."), [getGMInstrumentName](#a23027bf8953700f81989df8fba4b5536 "Returns the standard name of a GM instrument, or nullptr if unknown for this index.")

References [isProgramChange()](#a367da7ea3c084e8cfcd7326852937e91).

Referenced by [isProgramChange()](#a367da7ea3c084e8cfcd7326852937e91).

## [◆](#a6f7c39926ae2516d91c15febf28b8271)getProgramChangeNumber()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getProgramChangeNumber | ( |  | ) | const | | noexcept |

Returns the new program number of a program change message.

If the message isn't a program change, the value returned is undefined.

See also
:   [isProgramChange](#a367da7ea3c084e8cfcd7326852937e91 "Returns true if the message is a program (patch) change message."), [getGMInstrumentName](#a23027bf8953700f81989df8fba4b5536 "Returns the standard name of a GM instrument, or nullptr if unknown for this index.")

References [getProgramChangeNumber()](#a6f7c39926ae2516d91c15febf28b8271).

Referenced by [getProgramChangeNumber()](#a6f7c39926ae2516d91c15febf28b8271).

## [◆](#a25d6eb7f5e6c4f7580ee1ef12026da55)programChange()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::programChange | ( | int | *channel*, | |  |  | int | *programNumber* ) | | staticnoexcept |

Creates a program-change message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | programNumber | the midi program number, 0 to 127 |

See also
:   [isProgramChange](#a367da7ea3c084e8cfcd7326852937e91 "Returns true if the message is a program (patch) change message."), [getGMInstrumentName](#a23027bf8953700f81989df8fba4b5536 "Returns the standard name of a GM instrument, or nullptr if unknown for this index.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [programChange()](#a25d6eb7f5e6c4f7580ee1ef12026da55).

Referenced by [programChange()](#a25d6eb7f5e6c4f7580ee1ef12026da55).

## [◆](#a572bf69e17b15ab23e38a2925c549cd3)isPitchWheel()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isPitchWheel | ( |  | ) | const | | noexcept |

Returns true if the message is a pitch-wheel move.

See also
:   [getPitchWheelValue](#afba9e2792f384f17d0575cae3b187f62 "Returns the pitch wheel position from a pitch-wheel move message."), [pitchWheel](#a2e9fe2410b267b3c61f2a67458a30789 "Creates a pitch-wheel move message.")

References [isPitchWheel()](#a572bf69e17b15ab23e38a2925c549cd3).

Referenced by [isPitchWheel()](#a572bf69e17b15ab23e38a2925c549cd3).

## [◆](#afba9e2792f384f17d0575cae3b187f62)getPitchWheelValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getPitchWheelValue | ( |  | ) | const | | noexcept |

Returns the pitch wheel position from a pitch-wheel move message.

The value returned is a 14-bit number from 0 to 0x3fff, indicating the wheel position. If called for messages which aren't pitch wheel events, the number returned will be nonsense.

See also
:   [isPitchWheel](#a572bf69e17b15ab23e38a2925c549cd3 "Returns true if the message is a pitch-wheel move.")

References [getPitchWheelValue()](#afba9e2792f384f17d0575cae3b187f62).

Referenced by [getPitchWheelValue()](#afba9e2792f384f17d0575cae3b187f62).

## [◆](#a2e9fe2410b267b3c61f2a67458a30789)pitchWheel()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::pitchWheel | ( | int | *channel*, | |  |  | int | *position* ) | | staticnoexcept |

Creates a pitch-wheel move message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | position | the wheel position, in the range 0 to 16383 |

See also
:   [isPitchWheel](#a572bf69e17b15ab23e38a2925c549cd3 "Returns true if the message is a pitch-wheel move.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [pitchWheel()](#a2e9fe2410b267b3c61f2a67458a30789).

Referenced by [pitchWheel()](#a2e9fe2410b267b3c61f2a67458a30789).

## [◆](#a127c56bce975d7e6945e81cf4fe64785)isAftertouch()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isAftertouch | ( |  | ) | const | | noexcept |

Returns true if the message is an aftertouch event.

For aftertouch events, use the [getNoteNumber()](#a69fea01cb28a1d91d74a9b98ee0e7ed2 "Returns the midi note number for note-on and note-off messages.") method to find out the key that it applies to, and [getAfterTouchValue()](#aa949b1b10c8a6707590be538e3a9978e "Returns the amount of aftertouch from an aftertouch messages.") to find out the amount. Use [getChannel()](#a1bbefa2b40921e18b8993e8758f26d5f "Returns the midi channel associated with the message.") to find out the channel.

See also
:   getAftertouchValue, [getNoteNumber](#a69fea01cb28a1d91d74a9b98ee0e7ed2 "Returns the midi note number for note-on and note-off messages.")

References [isAftertouch()](#a127c56bce975d7e6945e81cf4fe64785).

Referenced by [isAftertouch()](#a127c56bce975d7e6945e81cf4fe64785).

## [◆](#aa949b1b10c8a6707590be538e3a9978e)getAfterTouchValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getAfterTouchValue | ( |  | ) | const | | noexcept |

Returns the amount of aftertouch from an aftertouch messages.

The value returned is in the range 0 to 127, and will be nonsense for messages other than aftertouch messages.

See also
:   [isAftertouch](#a127c56bce975d7e6945e81cf4fe64785 "Returns true if the message is an aftertouch event.")

References [getAfterTouchValue()](#aa949b1b10c8a6707590be538e3a9978e).

Referenced by [getAfterTouchValue()](#aa949b1b10c8a6707590be538e3a9978e).

## [◆](#a02d92615dc5ab48a72f9406fff432588)aftertouchChange()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::aftertouchChange | ( | int | *channel*, | |  |  | int | *noteNumber*, | |  |  | int | *aftertouchAmount* ) | | staticnoexcept |

Creates an aftertouch message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | noteNumber | the key number, 0 to 127 |
    | aftertouchAmount | the amount of aftertouch, 0 to 127 |

See also
:   [isAftertouch](#a127c56bce975d7e6945e81cf4fe64785 "Returns true if the message is an aftertouch event.")

References [aftertouchChange()](#a02d92615dc5ab48a72f9406fff432588), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [aftertouchChange()](#a02d92615dc5ab48a72f9406fff432588).

## [◆](#adabee059226be1985496a0600ccbec93)isChannelPressure()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isChannelPressure | ( |  | ) | const | | noexcept |

Returns true if the message is a channel-pressure change event.

This is like aftertouch, but common to the whole channel rather than a specific note. Use [getChannelPressureValue()](#a4644b1b4cade54893c2d0cd26f207a88 "Returns the pressure from a channel pressure change message.") to find out the pressure, and [getChannel()](#a1bbefa2b40921e18b8993e8758f26d5f "Returns the midi channel associated with the message.") to find out the channel.

See also
:   [channelPressureChange](#af69e18491a714d17d88925c1c79e37ef "Creates a channel-pressure change event.")

References [isChannelPressure()](#adabee059226be1985496a0600ccbec93).

Referenced by [isChannelPressure()](#adabee059226be1985496a0600ccbec93).

## [◆](#a4644b1b4cade54893c2d0cd26f207a88)getChannelPressureValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getChannelPressureValue | ( |  | ) | const | | noexcept |

Returns the pressure from a channel pressure change message.

Returns
:   the pressure, in the range 0 to 127

See also
:   [isChannelPressure](#adabee059226be1985496a0600ccbec93 "Returns true if the message is a channel-pressure change event."), [channelPressureChange](#af69e18491a714d17d88925c1c79e37ef "Creates a channel-pressure change event.")

References [getChannelPressureValue()](#a4644b1b4cade54893c2d0cd26f207a88).

Referenced by [getChannelPressureValue()](#a4644b1b4cade54893c2d0cd26f207a88).

## [◆](#af69e18491a714d17d88925c1c79e37ef)channelPressureChange()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::channelPressureChange | ( | int | *channel*, | |  |  | int | *pressure* ) | | staticnoexcept |

Creates a channel-pressure change event.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel: 1 to 16 |
    | pressure | the pressure, 0 to 127 |

See also
:   [isChannelPressure](#adabee059226be1985496a0600ccbec93 "Returns true if the message is a channel-pressure change event.")

References [channelPressureChange()](#af69e18491a714d17d88925c1c79e37ef), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [channelPressureChange()](#af69e18491a714d17d88925c1c79e37ef).

## [◆](#a36c7ec09c09bdfe733a4a358dc3fd2d1)isController()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isController | ( |  | ) | const | | noexcept |

Returns true if this is a midi controller message.

See also
:   [getControllerNumber](#a40a5378853e6ea2cb567f0c9d31083f4 "Returns the controller number of a controller message."), [getControllerValue](#ab9ea385dfd4c3dc441f44d438e77dce1 "Returns the controller value from a controller message."), [controllerEvent](#a2f5d7273b66f1b411fefc5bf673f3957 "Creates a controller message.")

References [isController()](#a36c7ec09c09bdfe733a4a358dc3fd2d1).

Referenced by [isController()](#a36c7ec09c09bdfe733a4a358dc3fd2d1).

## [◆](#a40a5378853e6ea2cb567f0c9d31083f4)getControllerNumber()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getControllerNumber | ( |  | ) | const | | noexcept |

Returns the controller number of a controller message.

The name of the controller can be looked up using the [getControllerName()](#aa9a8d7fd68c515aabfe02209a8c89320 "Returns the name of a controller type number, or nullptr if unknown for this controller number.") method. Note that the value returned is invalid for messages that aren't controller changes.

See also
:   [isController](#a36c7ec09c09bdfe733a4a358dc3fd2d1 "Returns true if this is a midi controller message."), [getControllerName](#aa9a8d7fd68c515aabfe02209a8c89320 "Returns the name of a controller type number, or nullptr if unknown for this controller number."), [getControllerValue](#ab9ea385dfd4c3dc441f44d438e77dce1 "Returns the controller value from a controller message.")

References [getControllerNumber()](#a40a5378853e6ea2cb567f0c9d31083f4).

Referenced by [getControllerNumber()](#a40a5378853e6ea2cb567f0c9d31083f4).

## [◆](#ab9ea385dfd4c3dc441f44d438e77dce1)getControllerValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getControllerValue | ( |  | ) | const | | noexcept |

Returns the controller value from a controller message.

A value 0 to 127 is returned to indicate the new controller position. Note that the value returned is invalid for messages that aren't controller changes.

See also
:   [isController](#a36c7ec09c09bdfe733a4a358dc3fd2d1 "Returns true if this is a midi controller message."), [getControllerNumber](#a40a5378853e6ea2cb567f0c9d31083f4 "Returns the controller number of a controller message.")

References [getControllerValue()](#ab9ea385dfd4c3dc441f44d438e77dce1).

Referenced by [getControllerValue()](#ab9ea385dfd4c3dc441f44d438e77dce1).

## [◆](#a8c55565138c058b5362985174d7ce2f9)isControllerOfType()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isControllerOfType | ( | int | *controllerType* | ) | const | | noexcept |

Returns true if this message is a controller message and if it has the specified controller type.

References [isControllerOfType()](#a8c55565138c058b5362985174d7ce2f9).

Referenced by [isControllerOfType()](#a8c55565138c058b5362985174d7ce2f9).

## [◆](#a2f5d7273b66f1b411fefc5bf673f3957)controllerEvent()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::controllerEvent | ( | int | *channel*, | |  |  | int | *controllerType*, | |  |  | int | *value* ) | | staticnoexcept |

Creates a controller message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |
    | controllerType | the type of controller |
    | value | the controller value |

See also
:   [isController](#a36c7ec09c09bdfe733a4a358dc3fd2d1 "Returns true if this is a midi controller message.")

References [controllerEvent()](#a2f5d7273b66f1b411fefc5bf673f3957), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [controllerEvent()](#a2f5d7273b66f1b411fefc5bf673f3957).

## [◆](#abfbfa17638c9ee5c505125a99e9b4c2f)isAllNotesOff()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isAllNotesOff | ( |  | ) | const | | noexcept |

Checks whether this message is an all-notes-off message.

See also
:   [allNotesOff](#adb9829b5a02736eaf1f6366e5d4a0c63 "Creates an all-notes-off message.")

References [isAllNotesOff()](#abfbfa17638c9ee5c505125a99e9b4c2f).

Referenced by [isAllNotesOff()](#abfbfa17638c9ee5c505125a99e9b4c2f).

## [◆](#a3accca9b9056b8e5a9c0856d1477446e)isAllSoundOff()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isAllSoundOff | ( |  | ) | const | | noexcept |

Checks whether this message is an all-sound-off message.

See also
:   [allSoundOff](#ace052a5cf741f29cbd6ddd58c7cd3c94 "Creates an all-sound-off message.")

References [isAllSoundOff()](#a3accca9b9056b8e5a9c0856d1477446e).

Referenced by [isAllSoundOff()](#a3accca9b9056b8e5a9c0856d1477446e).

## [◆](#a95fbfbd9b4b9316ccde5024ac8230df4)isResetAllControllers()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isResetAllControllers | ( |  | ) | const | | noexcept |

Checks whether this message is a reset all controllers message.

See also
:   allControllerOff

References [isResetAllControllers()](#a95fbfbd9b4b9316ccde5024ac8230df4).

Referenced by [isResetAllControllers()](#a95fbfbd9b4b9316ccde5024ac8230df4).

## [◆](#adb9829b5a02736eaf1f6366e5d4a0c63)allNotesOff()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::allNotesOff | ( | int | *channel* | ) |  | | staticnoexcept |

Creates an all-notes-off message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |

See also
:   [isAllNotesOff](#abfbfa17638c9ee5c505125a99e9b4c2f "Checks whether this message is an all-notes-off message.")

References [allNotesOff()](#adb9829b5a02736eaf1f6366e5d4a0c63), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [allNotesOff()](#adb9829b5a02736eaf1f6366e5d4a0c63).

## [◆](#ace052a5cf741f29cbd6ddd58c7cd3c94)allSoundOff()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::allSoundOff | ( | int | *channel* | ) |  | | staticnoexcept |

Creates an all-sound-off message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |

See also
:   [isAllSoundOff](#a3accca9b9056b8e5a9c0856d1477446e "Checks whether this message is an all-sound-off message.")

References [allSoundOff()](#ace052a5cf741f29cbd6ddd58c7cd3c94), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [allSoundOff()](#ace052a5cf741f29cbd6ddd58c7cd3c94).

## [◆](#a6d337de799eeb203041700b1783b9ed0)allControllersOff()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::allControllersOff | ( | int | *channel* | ) |  | | staticnoexcept |

Creates an all-controllers-off message.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |

References [allControllersOff()](#a6d337de799eeb203041700b1783b9ed0), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [allControllersOff()](#a6d337de799eeb203041700b1783b9ed0).

## [◆](#ad17b8b75dcbcf97ed332e33639ced74a)isMetaEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isMetaEvent | ( |  | ) | const | | noexcept |

Returns true if this event is a meta-event.

Meta-events are things like tempo changes, track names, etc.

See also
:   [getMetaEventType](#a3648dbd7e5ec1eae5ba3753a133a5eed "Returns a meta-event's type number."), [isTrackMetaEvent](#a005e4e4b9aad895724c143812c4240f7 "Returns true if this is a 'track' meta-event."), [isEndOfTrackMetaEvent](#ab6563e54ed6890e4aefba360817dcc69 "Returns true if this is an 'end-of-track' meta-event."), [isTextMetaEvent](#a3546058a4ee9998ae4e5f6f0e562a7a2 "Returns true if this is a 'text' meta-event."), [isTrackNameEvent](#a45e605236e4bec644e16b2c0f2dddf16 "Returns true if this is an 'track name' meta-event."), [isTempoMetaEvent](#a8db4f0cfe41565bbf6d7ae19cad0b12c "Returns true if this is a 'tempo' meta-event."), [isTimeSignatureMetaEvent](#a85d7be242b059a446f33eb3f17b500d9 "Returns true if this is a 'time-signature' meta-event."), [isKeySignatureMetaEvent](#a54c3bb162c7dc94c2c43828d70e5c4fa "Returns true if this is a 'key-signature' meta-event."), [isMidiChannelMetaEvent](#ace345decebe6b5286ee6378da6d645a8 "Returns true if this is a 'channel' meta-event.")

References [isMetaEvent()](#ad17b8b75dcbcf97ed332e33639ced74a).

Referenced by [isMetaEvent()](#ad17b8b75dcbcf97ed332e33639ced74a).

## [◆](#a3648dbd7e5ec1eae5ba3753a133a5eed)getMetaEventType()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getMetaEventType | ( |  | ) | const | | noexcept |

Returns a meta-event's type number.

If the message isn't a meta-event, this will return -1.

See also
:   [isMetaEvent](#ad17b8b75dcbcf97ed332e33639ced74a "Returns true if this event is a meta-event."), [isTrackMetaEvent](#a005e4e4b9aad895724c143812c4240f7 "Returns true if this is a 'track' meta-event."), [isEndOfTrackMetaEvent](#ab6563e54ed6890e4aefba360817dcc69 "Returns true if this is an 'end-of-track' meta-event."), [isTextMetaEvent](#a3546058a4ee9998ae4e5f6f0e562a7a2 "Returns true if this is a 'text' meta-event."), [isTrackNameEvent](#a45e605236e4bec644e16b2c0f2dddf16 "Returns true if this is an 'track name' meta-event."), [isTempoMetaEvent](#a8db4f0cfe41565bbf6d7ae19cad0b12c "Returns true if this is a 'tempo' meta-event."), [isTimeSignatureMetaEvent](#a85d7be242b059a446f33eb3f17b500d9 "Returns true if this is a 'time-signature' meta-event."), [isKeySignatureMetaEvent](#a54c3bb162c7dc94c2c43828d70e5c4fa "Returns true if this is a 'key-signature' meta-event."), [isMidiChannelMetaEvent](#ace345decebe6b5286ee6378da6d645a8 "Returns true if this is a 'channel' meta-event.")

References [getMetaEventType()](#a3648dbd7e5ec1eae5ba3753a133a5eed).

Referenced by [getMetaEventType()](#a3648dbd7e5ec1eae5ba3753a133a5eed).

## [◆](#a520311ab558fa6fe0dadff6829243f2e)getMetaEventData()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* juce::MidiMessage::getMetaEventData | ( |  | ) | const | | noexcept |

Returns a pointer to the data in a meta-event.

See also
:   [isMetaEvent](#ad17b8b75dcbcf97ed332e33639ced74a "Returns true if this event is a meta-event."), [getMetaEventLength](#a9919f84e1636d582ae4787da494cdbe0 "Returns the length of the data for a meta-event.")

References [getMetaEventData()](#a520311ab558fa6fe0dadff6829243f2e).

Referenced by [getMetaEventData()](#a520311ab558fa6fe0dadff6829243f2e).

## [◆](#a9919f84e1636d582ae4787da494cdbe0)getMetaEventLength()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getMetaEventLength | ( |  | ) | const | | noexcept |

Returns the length of the data for a meta-event.

See also
:   [isMetaEvent](#ad17b8b75dcbcf97ed332e33639ced74a "Returns true if this event is a meta-event."), [getMetaEventData](#a520311ab558fa6fe0dadff6829243f2e "Returns a pointer to the data in a meta-event.")

References [getMetaEventLength()](#a9919f84e1636d582ae4787da494cdbe0).

Referenced by [getMetaEventLength()](#a9919f84e1636d582ae4787da494cdbe0).

## [◆](#a005e4e4b9aad895724c143812c4240f7)isTrackMetaEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isTrackMetaEvent | ( |  | ) | const | | noexcept |

Returns true if this is a 'track' meta-event.

References [isTrackMetaEvent()](#a005e4e4b9aad895724c143812c4240f7).

Referenced by [isTrackMetaEvent()](#a005e4e4b9aad895724c143812c4240f7).

## [◆](#ab6563e54ed6890e4aefba360817dcc69)isEndOfTrackMetaEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isEndOfTrackMetaEvent | ( |  | ) | const | | noexcept |

Returns true if this is an 'end-of-track' meta-event.

References [isEndOfTrackMetaEvent()](#ab6563e54ed6890e4aefba360817dcc69).

Referenced by [isEndOfTrackMetaEvent()](#ab6563e54ed6890e4aefba360817dcc69).

## [◆](#ae4258d6ed495a113d76b2610eb6b012c)endOfTrack()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::endOfTrack | ( |  | ) |  | | staticnoexcept |

Creates an end-of-track meta-event.

See also
:   [isEndOfTrackMetaEvent](#ab6563e54ed6890e4aefba360817dcc69 "Returns true if this is an 'end-of-track' meta-event.")

References [endOfTrack()](#ae4258d6ed495a113d76b2610eb6b012c), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [endOfTrack()](#ae4258d6ed495a113d76b2610eb6b012c).

## [◆](#a45e605236e4bec644e16b2c0f2dddf16)isTrackNameEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isTrackNameEvent | ( |  | ) | const | | noexcept |

Returns true if this is an 'track name' meta-event.

You can use the [getTextFromTextMetaEvent()](#ae4a26662368033f59ac4cdd2a46a99e7 "Returns the text from a text meta-event.") method to get the track's name.

References [isTrackNameEvent()](#a45e605236e4bec644e16b2c0f2dddf16).

Referenced by [isTrackNameEvent()](#a45e605236e4bec644e16b2c0f2dddf16).

## [◆](#a3546058a4ee9998ae4e5f6f0e562a7a2)isTextMetaEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isTextMetaEvent | ( |  | ) | const | | noexcept |

Returns true if this is a 'text' meta-event.

See also
:   [getTextFromTextMetaEvent](#ae4a26662368033f59ac4cdd2a46a99e7 "Returns the text from a text meta-event.")

References [isTextMetaEvent()](#a3546058a4ee9998ae4e5f6f0e562a7a2).

Referenced by [isTextMetaEvent()](#a3546058a4ee9998ae4e5f6f0e562a7a2).

## [◆](#ae4a26662368033f59ac4cdd2a46a99e7)getTextFromTextMetaEvent()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [String](classjuce_1_1String.html) juce::MidiMessage::getTextFromTextMetaEvent | ( |  | ) | const |

Returns the text from a text meta-event.

See also
:   [isTextMetaEvent](#a3546058a4ee9998ae4e5f6f0e562a7a2 "Returns true if this is a 'text' meta-event.")

References [getTextFromTextMetaEvent()](#ae4a26662368033f59ac4cdd2a46a99e7).

Referenced by [getTextFromTextMetaEvent()](#ae4a26662368033f59ac4cdd2a46a99e7).

## [◆](#add12ba920f1d288c5e9c6650f15b651f)textMetaEvent()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::textMetaEvent | ( | int | *type*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *text* ) | | static |

Creates a text meta-event.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [textMetaEvent()](#add12ba920f1d288c5e9c6650f15b651f).

Referenced by [textMetaEvent()](#add12ba920f1d288c5e9c6650f15b651f).

## [◆](#a8db4f0cfe41565bbf6d7ae19cad0b12c)isTempoMetaEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isTempoMetaEvent | ( |  | ) | const | | noexcept |

Returns true if this is a 'tempo' meta-event.

See also
:   [getTempoMetaEventTickLength](#ab2f051d28e74ffd9a078b52bffa0eb10 "Returns the tick length from a tempo meta-event."), [getTempoSecondsPerQuarterNote](#aa0b622f8fc4ebe5ae5cf1b72c757a42e "Calculates the seconds-per-quarter-note from a tempo meta-event.")

References [isTempoMetaEvent()](#a8db4f0cfe41565bbf6d7ae19cad0b12c).

Referenced by [isTempoMetaEvent()](#a8db4f0cfe41565bbf6d7ae19cad0b12c).

## [◆](#ab2f051d28e74ffd9a078b52bffa0eb10)getTempoMetaEventTickLength()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | double juce::MidiMessage::getTempoMetaEventTickLength | ( | short | *timeFormat* | ) | const | | noexcept |

Returns the tick length from a tempo meta-event.

Parameters
:   |  |  |
    | --- | --- |
    | timeFormat | the 16-bit time format value from the midi file's header. |

Returns
:   the tick length (in seconds).

See also
:   [isTempoMetaEvent](#a8db4f0cfe41565bbf6d7ae19cad0b12c "Returns true if this is a 'tempo' meta-event.")

References [getTempoMetaEventTickLength()](#ab2f051d28e74ffd9a078b52bffa0eb10).

Referenced by [getTempoMetaEventTickLength()](#ab2f051d28e74ffd9a078b52bffa0eb10).

## [◆](#aa0b622f8fc4ebe5ae5cf1b72c757a42e)getTempoSecondsPerQuarterNote()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::MidiMessage::getTempoSecondsPerQuarterNote | ( |  | ) | const | | noexcept |

Calculates the seconds-per-quarter-note from a tempo meta-event.

See also
:   [isTempoMetaEvent](#a8db4f0cfe41565bbf6d7ae19cad0b12c "Returns true if this is a 'tempo' meta-event."), [getTempoMetaEventTickLength](#ab2f051d28e74ffd9a078b52bffa0eb10 "Returns the tick length from a tempo meta-event.")

References [getTempoSecondsPerQuarterNote()](#aa0b622f8fc4ebe5ae5cf1b72c757a42e).

Referenced by [getTempoSecondsPerQuarterNote()](#aa0b622f8fc4ebe5ae5cf1b72c757a42e).

## [◆](#a1aae428dcccbb9077dd40e5e3f1b6e51)tempoMetaEvent()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::tempoMetaEvent | ( | int | *microsecondsPerQuarterNote* | ) |  | | staticnoexcept |

Creates a tempo meta-event.

See also
:   [isTempoMetaEvent](#a8db4f0cfe41565bbf6d7ae19cad0b12c "Returns true if this is a 'tempo' meta-event.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [tempoMetaEvent()](#a1aae428dcccbb9077dd40e5e3f1b6e51).

Referenced by [tempoMetaEvent()](#a1aae428dcccbb9077dd40e5e3f1b6e51).

## [◆](#a85d7be242b059a446f33eb3f17b500d9)isTimeSignatureMetaEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isTimeSignatureMetaEvent | ( |  | ) | const | | noexcept |

Returns true if this is a 'time-signature' meta-event.

See also
:   [getTimeSignatureInfo](#a3831918f31ff5cdc94bfc2ca1b6ae989 "Returns the time-signature values from a time-signature meta-event.")

References [isTimeSignatureMetaEvent()](#a85d7be242b059a446f33eb3f17b500d9).

Referenced by [isTimeSignatureMetaEvent()](#a85d7be242b059a446f33eb3f17b500d9).

## [◆](#a3831918f31ff5cdc94bfc2ca1b6ae989)getTimeSignatureInfo()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MidiMessage::getTimeSignatureInfo | ( | int & | *numerator*, | |  |  | int & | *denominator* ) const | | noexcept |

Returns the time-signature values from a time-signature meta-event.

See also
:   [isTimeSignatureMetaEvent](#a85d7be242b059a446f33eb3f17b500d9 "Returns true if this is a 'time-signature' meta-event.")

References [getTimeSignatureInfo()](#a3831918f31ff5cdc94bfc2ca1b6ae989).

Referenced by [getTimeSignatureInfo()](#a3831918f31ff5cdc94bfc2ca1b6ae989).

## [◆](#af727c3418275593bc0cacb2b057d3b73)timeSignatureMetaEvent()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::timeSignatureMetaEvent | ( | int | *numerator*, | |  |  | int | *denominator* ) | | static |

Creates a time-signature meta-event.

See also
:   [isTimeSignatureMetaEvent](#a85d7be242b059a446f33eb3f17b500d9 "Returns true if this is a 'time-signature' meta-event.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [timeSignatureMetaEvent()](#af727c3418275593bc0cacb2b057d3b73).

Referenced by [timeSignatureMetaEvent()](#af727c3418275593bc0cacb2b057d3b73).

## [◆](#a54c3bb162c7dc94c2c43828d70e5c4fa)isKeySignatureMetaEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isKeySignatureMetaEvent | ( |  | ) | const | | noexcept |

Returns true if this is a 'key-signature' meta-event.

See also
:   [getKeySignatureNumberOfSharpsOrFlats](#a13528bfce58e14b85eaabd13bc300cd3 "Returns the key from a key-signature meta-event."), [isKeySignatureMajorKey](#acdb69f762e171077eb46e1348c67cefb "Returns true if this key-signature event is major, or false if it's minor.")

References [isKeySignatureMetaEvent()](#a54c3bb162c7dc94c2c43828d70e5c4fa).

Referenced by [isKeySignatureMetaEvent()](#a54c3bb162c7dc94c2c43828d70e5c4fa).

## [◆](#a13528bfce58e14b85eaabd13bc300cd3)getKeySignatureNumberOfSharpsOrFlats()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getKeySignatureNumberOfSharpsOrFlats | ( |  | ) | const | | noexcept |

Returns the key from a key-signature meta-event.

This method must only be called if [isKeySignatureMetaEvent()](#a54c3bb162c7dc94c2c43828d70e5c4fa "Returns true if this is a 'key-signature' meta-event.") is true. A positive number here indicates the number of sharps in the key signature, and a negative number indicates a number of flats. So e.g. 3 = F# + C# + G#, -2 = Bb + Eb

See also
:   [isKeySignatureMetaEvent](#a54c3bb162c7dc94c2c43828d70e5c4fa "Returns true if this is a 'key-signature' meta-event."), [isKeySignatureMajorKey](#acdb69f762e171077eb46e1348c67cefb "Returns true if this key-signature event is major, or false if it's minor.")

References [getKeySignatureNumberOfSharpsOrFlats()](#a13528bfce58e14b85eaabd13bc300cd3).

Referenced by [getKeySignatureNumberOfSharpsOrFlats()](#a13528bfce58e14b85eaabd13bc300cd3).

## [◆](#acdb69f762e171077eb46e1348c67cefb)isKeySignatureMajorKey()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isKeySignatureMajorKey | ( |  | ) | const | | noexcept |

Returns true if this key-signature event is major, or false if it's minor.

This method must only be called if [isKeySignatureMetaEvent()](#a54c3bb162c7dc94c2c43828d70e5c4fa "Returns true if this is a 'key-signature' meta-event.") is true.

References [isKeySignatureMajorKey()](#acdb69f762e171077eb46e1348c67cefb).

Referenced by [isKeySignatureMajorKey()](#acdb69f762e171077eb46e1348c67cefb).

## [◆](#a191dd2b17e04661d9779bdf45965eed7)keySignatureMetaEvent()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::keySignatureMetaEvent | ( | int | *numberOfSharpsOrFlats*, | |  |  | bool | *isMinorKey* ) | | static |

Creates a key-signature meta-event.

Parameters
:   |  |  |
    | --- | --- |
    | numberOfSharpsOrFlats | if positive, this indicates the number of sharps in the key; if negative, the number of flats |
    | isMinorKey | if true, the key is minor; if false, it is major |

See also
:   [isKeySignatureMetaEvent](#a54c3bb162c7dc94c2c43828d70e5c4fa "Returns true if this is a 'key-signature' meta-event.")

References [keySignatureMetaEvent()](#a191dd2b17e04661d9779bdf45965eed7), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [keySignatureMetaEvent()](#a191dd2b17e04661d9779bdf45965eed7).

## [◆](#ace345decebe6b5286ee6378da6d645a8)isMidiChannelMetaEvent()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isMidiChannelMetaEvent | ( |  | ) | const | | noexcept |

Returns true if this is a 'channel' meta-event.

A channel meta-event specifies the midi channel that should be used for subsequent meta-events.

See also
:   [getMidiChannelMetaEventChannel](#a814803b2d89ae0d99e76fe5c4df55e68 "Returns the channel number from a channel meta-event.")

References [isMidiChannelMetaEvent()](#ace345decebe6b5286ee6378da6d645a8).

Referenced by [isMidiChannelMetaEvent()](#ace345decebe6b5286ee6378da6d645a8).

## [◆](#a814803b2d89ae0d99e76fe5c4df55e68)getMidiChannelMetaEventChannel()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getMidiChannelMetaEventChannel | ( |  | ) | const | | noexcept |

Returns the channel number from a channel meta-event.

Returns
:   the channel, in the range 1 to 16.

See also
:   [isMidiChannelMetaEvent](#ace345decebe6b5286ee6378da6d645a8 "Returns true if this is a 'channel' meta-event.")

References [getMidiChannelMetaEventChannel()](#a814803b2d89ae0d99e76fe5c4df55e68).

Referenced by [getMidiChannelMetaEventChannel()](#a814803b2d89ae0d99e76fe5c4df55e68).

## [◆](#acec67cc2d1e330b46719bb4b22606569)midiChannelMetaEvent()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::midiChannelMetaEvent | ( | int | *channel* | ) |  | | staticnoexcept |

Creates a midi channel meta-event.

Parameters
:   |  |  |
    | --- | --- |
    | channel | the midi channel, in the range 1 to 16 |

See also
:   [isMidiChannelMetaEvent](#ace345decebe6b5286ee6378da6d645a8 "Returns true if this is a 'channel' meta-event.")

References [midiChannelMetaEvent()](#acec67cc2d1e330b46719bb4b22606569), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [midiChannelMetaEvent()](#acec67cc2d1e330b46719bb4b22606569).

## [◆](#aa0087c36b7d59efe3ee2923ce3e6e838)isActiveSense()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isActiveSense | ( |  | ) | const | | noexcept |

Returns true if this is an active-sense message.

References [isActiveSense()](#aa0087c36b7d59efe3ee2923ce3e6e838).

Referenced by [isActiveSense()](#aa0087c36b7d59efe3ee2923ce3e6e838).

## [◆](#a427cb157e1b3a282a9c75bb57f14dd72)isMidiStart()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isMidiStart | ( |  | ) | const | | noexcept |

Returns true if this is a midi start event.

See also
:   [midiStart](#af89ad05f0562453ed15d76db16788097 "Creates a midi start event.")

References [isMidiStart()](#a427cb157e1b3a282a9c75bb57f14dd72).

Referenced by [isMidiStart()](#a427cb157e1b3a282a9c75bb57f14dd72).

## [◆](#af89ad05f0562453ed15d76db16788097)midiStart()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::midiStart | ( |  | ) |  | | staticnoexcept |

Creates a midi start event.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [midiStart()](#af89ad05f0562453ed15d76db16788097).

Referenced by [midiStart()](#af89ad05f0562453ed15d76db16788097).

## [◆](#a62481147f46da4a6592e2d974d4071e6)isMidiContinue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isMidiContinue | ( |  | ) | const | | noexcept |

Returns true if this is a midi continue event.

See also
:   [midiContinue](#a7ebfdc969b7e059d88e62978cec782bc "Creates a midi continue event.")

References [isMidiContinue()](#a62481147f46da4a6592e2d974d4071e6).

Referenced by [isMidiContinue()](#a62481147f46da4a6592e2d974d4071e6).

## [◆](#a7ebfdc969b7e059d88e62978cec782bc)midiContinue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::midiContinue | ( |  | ) |  | | staticnoexcept |

Creates a midi continue event.

References [midiContinue()](#a7ebfdc969b7e059d88e62978cec782bc), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [midiContinue()](#a7ebfdc969b7e059d88e62978cec782bc).

## [◆](#a9ef4356478c2330ec5e7f7048f85e6c9)isMidiStop()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isMidiStop | ( |  | ) | const | | noexcept |

Returns true if this is a midi stop event.

See also
:   [midiStop](#a4663b840cc984c4c0f1b3bbf9e113e6c "Creates a midi stop event.")

References [isMidiStop()](#a9ef4356478c2330ec5e7f7048f85e6c9).

Referenced by [isMidiStop()](#a9ef4356478c2330ec5e7f7048f85e6c9).

## [◆](#a4663b840cc984c4c0f1b3bbf9e113e6c)midiStop()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::midiStop | ( |  | ) |  | | staticnoexcept |

Creates a midi stop event.

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [midiStop()](#a4663b840cc984c4c0f1b3bbf9e113e6c).

Referenced by [midiStop()](#a4663b840cc984c4c0f1b3bbf9e113e6c).

## [◆](#ae33155a670be4239833460454e24ba90)isMidiClock()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isMidiClock | ( |  | ) | const | | noexcept |

Returns true if this is a midi clock event.

See also
:   [midiClock](#a5bda1ba145a266e439365d74ce2e3190 "Creates a midi clock event."), [songPositionPointer](#ac971b76733734a435384577051b38a1e "Creates a song-position-pointer message.")

References [isMidiClock()](#ae33155a670be4239833460454e24ba90).

Referenced by [isMidiClock()](#ae33155a670be4239833460454e24ba90).

## [◆](#a5bda1ba145a266e439365d74ce2e3190)midiClock()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::midiClock | ( |  | ) |  | | staticnoexcept |

Creates a midi clock event.

References [midiClock()](#a5bda1ba145a266e439365d74ce2e3190), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [midiClock()](#a5bda1ba145a266e439365d74ce2e3190).

## [◆](#aedfaa7a13a99d2d4a749c086dba2a3c0)isSongPositionPointer()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isSongPositionPointer | ( |  | ) | const | | noexcept |

Returns true if this is a song-position-pointer message.

See also
:   [getSongPositionPointerMidiBeat](#a1423ba1e087072a4cf201b32c5060879 "Returns the midi beat-number of a song-position-pointer message."), [songPositionPointer](#ac971b76733734a435384577051b38a1e "Creates a song-position-pointer message.")

References [isSongPositionPointer()](#aedfaa7a13a99d2d4a749c086dba2a3c0).

Referenced by [isSongPositionPointer()](#aedfaa7a13a99d2d4a749c086dba2a3c0).

## [◆](#a1423ba1e087072a4cf201b32c5060879)getSongPositionPointerMidiBeat()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getSongPositionPointerMidiBeat | ( |  | ) | const | | noexcept |

Returns the midi beat-number of a song-position-pointer message.

See also
:   [isSongPositionPointer](#aedfaa7a13a99d2d4a749c086dba2a3c0 "Returns true if this is a song-position-pointer message."), [songPositionPointer](#ac971b76733734a435384577051b38a1e "Creates a song-position-pointer message.")

References [getSongPositionPointerMidiBeat()](#a1423ba1e087072a4cf201b32c5060879).

Referenced by [getSongPositionPointerMidiBeat()](#a1423ba1e087072a4cf201b32c5060879).

## [◆](#ac971b76733734a435384577051b38a1e)songPositionPointer()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::songPositionPointer | ( | int | *positionInMidiBeats* | ) |  | | staticnoexcept |

Creates a song-position-pointer message.

The position is a number of midi beats from the start of the song, where 1 midi beat is 6 midi clocks, and there are 24 midi clocks in a quarter-note. So there are 4 midi beats in a quarter-note.

See also
:   [isSongPositionPointer](#aedfaa7a13a99d2d4a749c086dba2a3c0 "Returns true if this is a song-position-pointer message."), [getSongPositionPointerMidiBeat](#a1423ba1e087072a4cf201b32c5060879 "Returns the midi beat-number of a song-position-pointer message.")

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [songPositionPointer()](#ac971b76733734a435384577051b38a1e).

Referenced by [songPositionPointer()](#ac971b76733734a435384577051b38a1e).

## [◆](#a326343b64716898e56a509a993a0a1be)isQuarterFrame()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isQuarterFrame | ( |  | ) | const | | noexcept |

Returns true if this is a quarter-frame midi timecode message.

See also
:   [quarterFrame](#aa58619e69c049ef54f18d31caa0554a8 "Creates a quarter-frame MTC message."), [getQuarterFrameSequenceNumber](#a2bb0938ce440833d973553ceae29bbba "Returns the sequence number of a quarter-frame midi timecode message."), [getQuarterFrameValue](#a430b240f1c66406ed67357510a9972e4 "Returns the value from a quarter-frame message.")

References [isQuarterFrame()](#a326343b64716898e56a509a993a0a1be).

Referenced by [isQuarterFrame()](#a326343b64716898e56a509a993a0a1be).

## [◆](#a2bb0938ce440833d973553ceae29bbba)getQuarterFrameSequenceNumber()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getQuarterFrameSequenceNumber | ( |  | ) | const | | noexcept |

Returns the sequence number of a quarter-frame midi timecode message.

This will be a value between 0 and 7.

See also
:   [isQuarterFrame](#a326343b64716898e56a509a993a0a1be "Returns true if this is a quarter-frame midi timecode message."), [getQuarterFrameValue](#a430b240f1c66406ed67357510a9972e4 "Returns the value from a quarter-frame message."), [quarterFrame](#aa58619e69c049ef54f18d31caa0554a8 "Creates a quarter-frame MTC message.")

References [getQuarterFrameSequenceNumber()](#a2bb0938ce440833d973553ceae29bbba).

Referenced by [getQuarterFrameSequenceNumber()](#a2bb0938ce440833d973553ceae29bbba).

## [◆](#a430b240f1c66406ed67357510a9972e4)getQuarterFrameValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MidiMessage::getQuarterFrameValue | ( |  | ) | const | | noexcept |

Returns the value from a quarter-frame message.

This will be the lower nybble of the message's data-byte, a value between 0 and 15

References [getQuarterFrameValue()](#a430b240f1c66406ed67357510a9972e4).

Referenced by [getQuarterFrameValue()](#a430b240f1c66406ed67357510a9972e4).

## [◆](#aa58619e69c049ef54f18d31caa0554a8)quarterFrame()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::quarterFrame | ( | int | *sequenceNumber*, | |  |  | int | *value* ) | | staticnoexcept |

Creates a quarter-frame MTC message.

Parameters
:   |  |  |
    | --- | --- |
    | sequenceNumber | a value 0 to 7 for the upper nybble of the message's data byte |
    | value | a value 0 to 15 for the lower nybble of the message's data byte |

References [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354), and [quarterFrame()](#aa58619e69c049ef54f18d31caa0554a8).

Referenced by [quarterFrame()](#aa58619e69c049ef54f18d31caa0554a8).

## [◆](#ab1c50865f2b122fc0961e57a3b130441)isFullFrame()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isFullFrame | ( |  | ) | const | | noexcept |

Returns true if this is a full-frame midi timecode message.

## [◆](#a166fd945e6dd5e34f6138b8442f8492f)getFullFrameParameters()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MidiMessage::getFullFrameParameters | ( | int & | *hours*, | |  |  | int & | *minutes*, | |  |  | int & | *seconds*, | |  |  | int & | *frames*, | |  |  | [SmpteTimecodeType](#ae4f511de7c3b7dce9536239442ba2ef7) & | *timecodeType* ) const | | noexcept |

Extracts the timecode information from a full-frame midi timecode message.

You should only call this on messages where you've used [isFullFrame()](#ab1c50865f2b122fc0961e57a3b130441 "Returns true if this is a full-frame midi timecode message.") to check that they're the right kind.

References [getFullFrameParameters()](#a166fd945e6dd5e34f6138b8442f8492f).

Referenced by [getFullFrameParameters()](#a166fd945e6dd5e34f6138b8442f8492f).

## [◆](#acefcfb9b039fd09010bdd59c80143386)fullFrame()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::fullFrame | ( | int | *hours*, | |  |  | int | *minutes*, | |  |  | int | *seconds*, | |  |  | int | *frames*, | |  |  | [SmpteTimecodeType](#ae4f511de7c3b7dce9536239442ba2ef7) | *timecodeType* ) | | static |

Creates a full-frame MTC message.

References [fullFrame()](#acefcfb9b039fd09010bdd59c80143386), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [fullFrame()](#acefcfb9b039fd09010bdd59c80143386).

## [◆](#a186df7c0426c848566c22d2741354448)isMidiMachineControlMessage()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isMidiMachineControlMessage | ( |  | ) | const | | noexcept |

Checks whether this is an MMC message.

If it is, you can use the [getMidiMachineControlCommand()](#a9077b47b505cde7690bb70e01a9e380e "For an MMC message, this returns its type.") to find out its type.

## [◆](#a9077b47b505cde7690bb70e01a9e380e)getMidiMachineControlCommand()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiMachineControlCommand](#a827fd0caac6fb3b99e1b8a0746b34710) juce::MidiMessage::getMidiMachineControlCommand | ( |  | ) | const | | noexcept |

For an MMC message, this returns its type.

Make sure it's actually an MMC message with [isMidiMachineControlMessage()](#a186df7c0426c848566c22d2741354448 "Checks whether this is an MMC message.") before calling this method.

References [getMidiMachineControlCommand()](#a9077b47b505cde7690bb70e01a9e380e).

Referenced by [getMidiMachineControlCommand()](#a9077b47b505cde7690bb70e01a9e380e).

## [◆](#a8647905920db847be446405479c95310)midiMachineControlCommand()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::midiMachineControlCommand | ( | [MidiMachineControlCommand](#a827fd0caac6fb3b99e1b8a0746b34710) | *command* | ) |  | | static |

Creates an MMC message.

References [command](juce__UnityPluginInterface_8h.html#a485dc2a0e5ed7da3d9f826367b36ee55a6440030ae8284cee96c1c88b356c45a7), [midiMachineControlCommand()](#a8647905920db847be446405479c95310), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [midiMachineControlCommand()](#a8647905920db847be446405479c95310).

## [◆](#ac9e3f8c17f6c7fd4549b0eba0a8fcbf1)isMidiMachineControlGoto()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::MidiMessage::isMidiMachineControlGoto | ( | int & | *hours*, | |  |  | int & | *minutes*, | |  |  | int & | *seconds*, | |  |  | int & | *frames* ) const | | noexcept |

Checks whether this is an MMC "goto" message.

If it is, the parameters passed-in are set to the time that the message contains.

See also
:   [midiMachineControlGoto](#a0d691287f2aea97725dfad230b60ef6e "Creates an MMC \"goto\" message.")

References [isMidiMachineControlGoto()](#ac9e3f8c17f6c7fd4549b0eba0a8fcbf1).

Referenced by [isMidiMachineControlGoto()](#ac9e3f8c17f6c7fd4549b0eba0a8fcbf1).

## [◆](#a0d691287f2aea97725dfad230b60ef6e)midiMachineControlGoto()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::midiMachineControlGoto | ( | int | *hours*, | |  |  | int | *minutes*, | |  |  | int | *seconds*, | |  |  | int | *frames* ) | | static |

Creates an MMC "goto" message.

This messages tells the device to go to a specific frame.

See also
:   [isMidiMachineControlGoto](#ac9e3f8c17f6c7fd4549b0eba0a8fcbf1 "Checks whether this is an MMC \"goto\" message.")

References [midiMachineControlGoto()](#a0d691287f2aea97725dfad230b60ef6e), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [midiMachineControlGoto()](#a0d691287f2aea97725dfad230b60ef6e).

## [◆](#a3748485df288b590fe5269eae32a1bd4)masterVolume()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::masterVolume | ( | float | *volume* | ) |  | | static |

Creates a master-volume change message.

Parameters
:   |  |  |
    | --- | --- |
    | volume | the volume, 0 to 1.0 |

References [masterVolume()](#a3748485df288b590fe5269eae32a1bd4), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [masterVolume()](#a3748485df288b590fe5269eae32a1bd4).

## [◆](#a00b1dade992cfb6598c98bf6f385b1e0)createSysExMessage() [1/2]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::createSysExMessage | ( | const void \* | *sysexData*, | |  |  | int | *dataSize* ) | | static |

Creates a system-exclusive message.

The data passed in is wrapped with header and tail bytes of 0xf0 and 0xf7.

References [createSysExMessage()](#a00b1dade992cfb6598c98bf6f385b1e0), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

Referenced by [createSysExMessage()](#a00b1dade992cfb6598c98bf6f385b1e0), and [createSysExMessage()](#a3d87448932300e02be216c8ede4acb93).

## [◆](#a3d87448932300e02be216c8ede4acb93)createSysExMessage() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiMessage](#a76181bf4b333da6b0b3e0b9f5c32e354) juce::MidiMessage::createSysExMessage | ( | [Span](classjuce_1_1Span.html)< const std::byte > | *data* | ) |  | | static |

Creates a system-exclusive message.

The data passed in is wrapped with header and tail bytes of 0xf0 and 0xf7.

References [createSysExMessage()](#a00b1dade992cfb6598c98bf6f385b1e0), and [MidiMessage()](#a76181bf4b333da6b0b3e0b9f5c32e354).

## [◆](#a25d90aec9d4db00504dcd9fa36a2508d)readVariableLengthValue()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [VariableLengthValue](structjuce_1_1MidiMessage_1_1VariableLengthValue.html) juce::MidiMessage::readVariableLengthValue | ( | const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* | *data*, | |  |  | int | *maxBytesToUse* ) | | staticnoexcept |

Reads a midi variable-length integer, with protection against buffer overflow.

Parameters
:   |  |  |
    | --- | --- |
    | data | the data to read the number from |
    | maxBytesToUse | the number of bytes in the region following data |

Returns
:   a struct containing the parsed value, and the number of bytes that were read. If parsing fails, both the value and bytesUsed fields will be set to 0 and isValid() will return false

## [◆](#a4e388587e0ecd786d001b639f120ba80)getMessageLengthFromFirstByte()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::MidiMessage::getMessageLengthFromFirstByte | ( | [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) | *firstByte* | ) |  | | staticnoexcept |

Based on the first byte of a short midi message, this uses a lookup table to return the message length (either 1, 2, or 3 bytes).

The value passed in must be 0x80 or higher.

Referenced by [MidiMessage()](#a078bcafea45b4473a80e28613ea765ed).

## [◆](#a2ae516172e20a83b865e9c133042d888)getMidiNoteName()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::MidiMessage::getMidiNoteName | ( | int | *noteNumber*, | |  |  | bool | *useSharps*, | |  |  | bool | *includeOctaveNumber*, | |  |  | int | *octaveNumForMiddleC* ) | | static |

Returns the name of a midi note number.

E.g "C", "D#", etc.

Parameters
:   |  |  |
    | --- | --- |
    | noteNumber | the midi note number, 0 to 127 |
    | useSharps | if true, sharpened notes are used, e.g. "C#", otherwise they'll be flattened, e.g. "Db" |
    | includeOctaveNumber | if true, the octave number will be appended to the string, e.g. "C#4" |
    | octaveNumForMiddleC | if an octave number is being appended, this indicates the number that will be used for middle C's octave |

See also
:   [getMidiNoteInHertz](#a49d28bac4b4bf8939bf80328689cff8b "Returns the frequency of a midi note number.")

## [◆](#a49d28bac4b4bf8939bf80328689cff8b)getMidiNoteInHertz()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | double juce::MidiMessage::getMidiNoteInHertz | ( | int | *noteNumber*, | |  |  | double | *frequencyOfA* = 440.0 ) | | staticnoexcept |

Returns the frequency of a midi note number.

The frequencyOfA parameter is an optional frequency for 'A', normally 440-444Hz for concert pitch.

See also
:   [getMidiNoteName](#a2ae516172e20a83b865e9c133042d888 "Returns the name of a midi note number.")

## [◆](#ab2d442206904a91b0f4af0efa42c578c)isMidiNoteBlack()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MidiMessage::isMidiNoteBlack | ( | int | *noteNumber* | ) |  | | staticnoexcept |

Returns true if the given midi note number is a black key.

References [isMidiNoteBlack()](#ab2d442206904a91b0f4af0efa42c578c).

Referenced by [isMidiNoteBlack()](#ab2d442206904a91b0f4af0efa42c578c).

## [◆](#a23027bf8953700f81989df8fba4b5536)getGMInstrumentName()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | const char \* juce::MidiMessage::getGMInstrumentName | ( | int | *midiInstrumentNumber* | ) |  | | static |

Returns the standard name of a GM instrument, or nullptr if unknown for this index.

Parameters
:   |  |  |
    | --- | --- |
    | midiInstrumentNumber | the program number 0 to 127 |

See also
:   [getProgramChangeNumber](#a6f7c39926ae2516d91c15febf28b8271 "Returns the new program number of a program change message.")

References [getGMInstrumentName()](#a23027bf8953700f81989df8fba4b5536).

Referenced by [getGMInstrumentName()](#a23027bf8953700f81989df8fba4b5536).

## [◆](#a5035d32211f418b0ac67818060fdd7fa)getGMInstrumentBankName()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | const char \* juce::MidiMessage::getGMInstrumentBankName | ( | int | *midiBankNumber* | ) |  | | static |

Returns the name of a bank of GM instruments, or nullptr if unknown for this bank number.

Parameters
:   |  |  |
    | --- | --- |
    | midiBankNumber | the bank, 0 to 15 |

References [getGMInstrumentBankName()](#a5035d32211f418b0ac67818060fdd7fa).

Referenced by [getGMInstrumentBankName()](#a5035d32211f418b0ac67818060fdd7fa).

## [◆](#a66e72c6dd60f626b7cba25591bd08f20)getRhythmInstrumentName()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | const char \* juce::MidiMessage::getRhythmInstrumentName | ( | int | *midiNoteNumber* | ) |  | | static |

Returns the standard name of a channel 10 percussion sound, or nullptr if unknown for this note number.

Parameters
:   |  |  |
    | --- | --- |
    | midiNoteNumber | the key number, 35 to 81 |

References [getRhythmInstrumentName()](#a66e72c6dd60f626b7cba25591bd08f20).

Referenced by [getRhythmInstrumentName()](#a66e72c6dd60f626b7cba25591bd08f20).

## [◆](#aa9a8d7fd68c515aabfe02209a8c89320)getControllerName()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | const char \* juce::MidiMessage::getControllerName | ( | int | *controllerNumber* | ) |  | | static |

Returns the name of a controller type number, or nullptr if unknown for this controller number.

See also
:   [getControllerNumber](#a40a5378853e6ea2cb567f0c9d31083f4 "Returns the controller number of a controller message.")

References [getControllerName()](#aa9a8d7fd68c515aabfe02209a8c89320).

Referenced by [getControllerName()](#aa9a8d7fd68c515aabfe02209a8c89320).

## [◆](#a988c2a4e10c64e623f17e5e1ed3af551)floatValueToMidiByte()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) juce::MidiMessage::floatValueToMidiByte | ( | float | *valueBetween0and1* | ) |  | | staticnoexcept |

Converts a floating-point value between 0 and 1 to a MIDI 7-bit value between 0 and 127.

References [floatValueToMidiByte()](#a988c2a4e10c64e623f17e5e1ed3af551).

Referenced by [floatValueToMidiByte()](#a988c2a4e10c64e623f17e5e1ed3af551).

## [◆](#a926cb483a0b251daeaed4d80e93569a0)pitchbendToPitchwheelPos()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [uint16](namespacejuce.html#a271a58626ca6e9b8c4e0e6d70f4f197b) juce::MidiMessage::pitchbendToPitchwheelPos | ( | float | *pitchbendInSemitones*, | |  |  | float | *pitchbendRangeInSemitones* ) | | staticnoexcept |

Converts a pitchbend value in semitones to a MIDI 14-bit pitchwheel position value.

References [pitchbendToPitchwheelPos()](#a926cb483a0b251daeaed4d80e93569a0).

Referenced by [pitchbendToPitchwheelPos()](#a926cb483a0b251daeaed4d80e93569a0).

## [◆](#a7113a4d7eaa9c6f68145e9c548ebe12e)asSpan() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [Span](classjuce_1_1Span.html)< const std::byte > juce::MidiMessage::asSpan | ( |  | ) | const & | | inline |

References [asSpan()](#a7113a4d7eaa9c6f68145e9c548ebe12e), [getRawData()](#a342af0844e52f1b734d3a607653a00bb), and [getRawDataSize()](#af68a867e8490d11cf5fa9a49ed53cb03).

Referenced by [asSpan()](#a7113a4d7eaa9c6f68145e9c548ebe12e), and [juce::MidiOutput::sendMessageNow()](classjuce_1_1MidiOutput.html#ad0bf0cdb41f5a5ee228ba3e148941b3b).

## [◆](#ab1229b8cad1a4191641480d879bb3b29)asSpan() [2/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [Span](classjuce_1_1Span.html)< const std::byte > juce::MidiMessage::asSpan | ( |  | ) | const && | | delete |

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