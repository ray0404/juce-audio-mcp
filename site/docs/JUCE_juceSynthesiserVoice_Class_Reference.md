- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html)

[Public Member Functions](#pub-methods) |
[Protected Member Functions](#pro-methods) |
[List of all members](classjuce_1_1SynthesiserVoice-members.html)

juce::SynthesiserVoice Class Referenceabstract

## Detailed Description

Represents a voice that a [Synthesiser](classjuce_1_1Synthesiser.html "Base class for a musical device that can play sounds.") can use to play a [SynthesiserSound](classjuce_1_1SynthesiserSound.html "Describes one of the sounds that a Synthesiser can play.").

A voice plays a single sound at a time, and a synthesiser holds an array of voices so that it can play polyphonically.

See also
:   [Synthesiser](classjuce_1_1Synthesiser.html "Base class for a musical device that can play sounds."), [SynthesiserSound](classjuce_1_1SynthesiserSound.html "Describes one of the sounds that a Synthesiser can play.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/synthesisers/[juce\_Synthesiser.h](juce__Synthesiser_8h.html)

Inheritance diagram for juce::SynthesiserVoice:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [SynthesiserVoice](#a36ca718d5dda1f2f050511a5a7004f95) () |
|  | Creates a voice. |
| virtual | [~SynthesiserVoice](#a3313d5ba5e32319b20c1b19df836da7e) () |
|  | Destructor. |
| int | [getCurrentlyPlayingNote](#aad7c3aeac20b90b7a84555b9c2deda00) () const noexcept |
|  | Returns the midi note that this voice is currently playing. |
| [SynthesiserSound::Ptr](classjuce_1_1SynthesiserSound.html#acad1bcca9aa181155e8c4a13733496d7) | [getCurrentlyPlayingSound](#af31f02b23feb5b3945061bb02a449f48) () const noexcept |
|  | Returns the sound that this voice is currently playing. |
| virtual bool | [canPlaySound](#adcafdc13b202ea41b7fb3ae3c8dfa9fb) ([SynthesiserSound](classjuce_1_1SynthesiserSound.html) \*)=0 |
|  | Must return true if this voice object is capable of playing the given sound. |
| virtual void | [startNote](#ab0b72c0d582adb32ee5767db1088d4e6) (int midiNoteNumber, float velocity, [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \*sound, int currentPitchWheelPosition)=0 |
|  | Called to start a new note. |
| virtual void | [stopNote](#a1191ebd48b56ad94bfc8aee6ddaacfcb) (float velocity, bool allowTailOff)=0 |
|  | Called to stop a note. |
| virtual bool | [isVoiceActive](#ac685e549dca88235c2c7e397fc8afebc) () const |
|  | Returns true if this voice is currently busy playing a sound. |
| virtual void | [pitchWheelMoved](#adf359c31d0c7a4d7dfaf49e495ac22bf) (int newPitchWheelValue)=0 |
|  | Called to let the voice know that the pitch wheel has been moved. |
| virtual void | [controllerMoved](#a94d1a7eb6d1caa98d79f65714956564b) (int controllerNumber, int newControllerValue)=0 |
|  | Called to let the voice know that a midi controller has been moved. |
| virtual void | [aftertouchChanged](#ab8729fce284390b37ae6018b6738436c) (int newAftertouchValue) |
|  | Called to let the voice know that the aftertouch has changed. |
| virtual void | [channelPressureChanged](#a711f67f6beb2d9e4bb454a05f003b28e) (int newChannelPressureValue) |
|  | Called to let the voice know that the channel pressure has changed. |
| virtual void | [renderNextBlock](#a4ae3716eb0c5e64179c83bed01154722) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< float > &outputBuffer, int startSample, int numSamples)=0 |
|  | Renders the next block of data for this voice. |
| virtual void | [renderNextBlock](#a44b0bb6b17ecf4be444a82f71ab97397) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< double > &outputBuffer, int startSample, int numSamples) |
|  | A double-precision version of [renderNextBlock()](#a4ae3716eb0c5e64179c83bed01154722 "Renders the next block of data for this voice."). |
| virtual void | [setCurrentPlaybackSampleRate](#a33a70893d150c14662154a31fb11a635) (double newRate) |
|  | Changes the voice's reference sample rate. |
| virtual bool | [isPlayingChannel](#a47bf30823ba94e3e7c9f9e9a3b2545a6) (int midiChannel) const |
|  | Returns true if the voice is currently playing a sound which is mapped to the given midi channel. |
| double | [getSampleRate](#a0770bdaf5aacf79f9a1f1a79130c7800) () const noexcept |
|  | Returns the current target sample rate at which rendering is being done. |
| bool | [isKeyDown](#a735b1eb79d46c54c3e732a68102a43f9) () const noexcept |
|  | Returns true if the key that triggered this voice is still held down. |
| void | [setKeyDown](#a7442b210df090699471999169ed47493) (bool isNowDown) noexcept |
|  | Allows you to modify the flag indicating that the key that triggered this voice is still held down. |
| bool | [isSustainPedalDown](#a23b4664d4c0893bb76ab47c14d6f4ce0) () const noexcept |
|  | Returns true if the sustain pedal is currently active for this voice. |
| void | [setSustainPedalDown](#a269e23da2b29d1866ed6eccc06293ea0) (bool isNowDown) noexcept |
|  | Modifies the sustain pedal flag. |
| bool | [isSostenutoPedalDown](#a04fc5742bbafdfd543dbced2b371b157) () const noexcept |
|  | Returns true if the sostenuto pedal is currently active for this voice. |
| void | [setSostenutoPedalDown](#a471d864fdab20c98d856948c7feea5b6) (bool isNowDown) noexcept |
|  | Modifies the sostenuto pedal flag. |
| bool | [isPlayingButReleased](#ae6e7a0c3941726debff161c73ac3c28b) () const noexcept |
|  | Returns true if a voice is sounding in its release phase. |
| bool | [wasStartedBefore](#abedd3e4da03653f13ca425f4465f6920) (const [SynthesiserVoice](#a36ca718d5dda1f2f050511a5a7004f95) &other) const noexcept |
|  | Returns true if this voice started playing its current note before the other voice did. |

|  |  |
| --- | --- |
| Protected Member Functions | |
| void | [clearCurrentNote](#ab29ff14f5b4cc6da256d5a98c02e12e1) () |
|  | Resets the state of this voice after a sound has finished playing. |

## Constructors and Destructors

## [◆](#a36ca718d5dda1f2f050511a5a7004f95)SynthesiserVoice()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::SynthesiserVoice::SynthesiserVoice | ( |  | ) |  |

Creates a voice.

Referenced by [Synthesiser](#a7886d686711e4405bd77fcf26f5bc683), and [wasStartedBefore()](#abedd3e4da03653f13ca425f4465f6920).

## [◆](#a3313d5ba5e32319b20c1b19df836da7e)~SynthesiserVoice()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual juce::SynthesiserVoice::~SynthesiserVoice | ( |  | ) |  | | virtual |

Destructor.

## Member Functions

## [◆](#aad7c3aeac20b90b7a84555b9c2deda00)getCurrentlyPlayingNote()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::SynthesiserVoice::getCurrentlyPlayingNote | ( |  | ) | const | | inlinenoexcept |

Returns the midi note that this voice is currently playing.

Returns a value less than 0 if no note is playing.

## [◆](#af31f02b23feb5b3945061bb02a449f48)getCurrentlyPlayingSound()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [SynthesiserSound::Ptr](classjuce_1_1SynthesiserSound.html#acad1bcca9aa181155e8c4a13733496d7) juce::SynthesiserVoice::getCurrentlyPlayingSound | ( |  | ) | const | | inlinenoexcept |

Returns the sound that this voice is currently playing.

Returns nullptr if it's not playing.

## [◆](#adcafdc13b202ea41b7fb3ae3c8dfa9fb)canPlaySound()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual bool juce::SynthesiserVoice::canPlaySound | ( | [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \* |  | ) |  | | pure virtual |

Must return true if this voice object is capable of playing the given sound.

If there are different classes of sound, and different classes of voice, a voice can choose which ones it wants to take on.

A typical implementation of this method may just return true if there's only one type of voice and sound, or it might check the type of the sound object passed-in and see if it's one that it understands.

Implemented in [juce::SamplerVoice](classjuce_1_1SamplerVoice.html#a275241214de0794694cbf3d3ccf90859).

## [◆](#ab0b72c0d582adb32ee5767db1088d4e6)startNote()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::startNote | ( | int | *midiNoteNumber*, | |  |  | float | *velocity*, | |  |  | [SynthesiserSound](classjuce_1_1SynthesiserSound.html) \* | *sound*, | |  |  | int | *currentPitchWheelPosition* ) | | pure virtual |

Called to start a new note.

This will be called during the rendering callback, so must be fast and thread-safe.

Implemented in [juce::SamplerVoice](classjuce_1_1SamplerVoice.html#a13b3f5925d8f36da8267c902c37e28cc).

## [◆](#a1191ebd48b56ad94bfc8aee6ddaacfcb)stopNote()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::stopNote | ( | float | *velocity*, | |  |  | bool | *allowTailOff* ) | | pure virtual |

Called to stop a note.

This will be called during the rendering callback, so must be fast and thread-safe.

The velocity indicates how quickly the note was released - 0 is slowly, 1 is quickly.

If allowTailOff is false or the voice doesn't want to tail-off, then it must stop all sound immediately, and must call [clearCurrentNote()](#ab29ff14f5b4cc6da256d5a98c02e12e1 "Resets the state of this voice after a sound has finished playing.") to reset the state of this voice and allow the synth to reassign it another sound.

If allowTailOff is true and the voice decides to do a tail-off, then it's allowed to begin fading out its sound, and it can stop playing until it's finished. As soon as it finishes playing (during the rendering callback), it must make sure that it calls [clearCurrentNote()](#ab29ff14f5b4cc6da256d5a98c02e12e1 "Resets the state of this voice after a sound has finished playing.").

Implemented in [juce::SamplerVoice](classjuce_1_1SamplerVoice.html#acd56dc9f2fb1d3eca6ed21c727cf5fa0).

## [◆](#ac685e549dca88235c2c7e397fc8afebc)isVoiceActive()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | virtual bool juce::SynthesiserVoice::isVoiceActive | ( |  | ) | const | | virtual |

Returns true if this voice is currently busy playing a sound.

By default this just checks the [getCurrentlyPlayingNote()](#aad7c3aeac20b90b7a84555b9c2deda00 "Returns the midi note that this voice is currently playing.") value, but can be overridden for more advanced checking.

Referenced by [isPlayingButReleased()](#ae6e7a0c3941726debff161c73ac3c28b).

## [◆](#adf359c31d0c7a4d7dfaf49e495ac22bf)pitchWheelMoved()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::pitchWheelMoved | ( | int | *newPitchWheelValue* | ) |  | | pure virtual |

Called to let the voice know that the pitch wheel has been moved.

This will be called during the rendering callback, so must be fast and thread-safe.

Implemented in [juce::SamplerVoice](classjuce_1_1SamplerVoice.html#a7c6e119a6b651e0f8cc5a728686b3169).

## [◆](#a94d1a7eb6d1caa98d79f65714956564b)controllerMoved()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::controllerMoved | ( | int | *controllerNumber*, | |  |  | int | *newControllerValue* ) | | pure virtual |

Called to let the voice know that a midi controller has been moved.

This will be called during the rendering callback, so must be fast and thread-safe.

Implemented in [juce::SamplerVoice](classjuce_1_1SamplerVoice.html#a1f0bcd228811900ade3b592c0c16a8ac).

## [◆](#ab8729fce284390b37ae6018b6738436c)aftertouchChanged()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::aftertouchChanged | ( | int | *newAftertouchValue* | ) |  | | virtual |

Called to let the voice know that the aftertouch has changed.

This will be called during the rendering callback, so must be fast and thread-safe.

## [◆](#a711f67f6beb2d9e4bb454a05f003b28e)channelPressureChanged()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::channelPressureChanged | ( | int | *newChannelPressureValue* | ) |  | | virtual |

Called to let the voice know that the channel pressure has changed.

This will be called during the rendering callback, so must be fast and thread-safe.

## [◆](#a4ae3716eb0c5e64179c83bed01154722)renderNextBlock() [1/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::renderNextBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< float > & | *outputBuffer*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | pure virtual |

Renders the next block of data for this voice.

The output audio data must be added to the current contents of the buffer provided. Only the region of the buffer between startSample and (startSample + numSamples) should be altered by this method.

If the voice is currently silent, it should just return without doing anything.

If the sound that the voice is playing finishes during the course of this rendered block, it must call [clearCurrentNote()](#ab29ff14f5b4cc6da256d5a98c02e12e1 "Resets the state of this voice after a sound has finished playing."), to tell the synthesiser that it has finished.

The size of the blocks that are rendered can change each time it is called, and may involve rendering as little as 1 sample at a time. In between rendering callbacks, the voice's methods will be called to tell it about note and controller events.

Implemented in [juce::SamplerVoice](classjuce_1_1SamplerVoice.html#a631d29d82ee5870ba8e1b952e9221ed6).

Referenced by [juce::SamplerVoice::renderNextBlock()](classjuce_1_1SamplerVoice.html#a631d29d82ee5870ba8e1b952e9221ed6).

## [◆](#a44b0bb6b17ecf4be444a82f71ab97397)renderNextBlock() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::renderNextBlock | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< double > & | *outputBuffer*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | virtual |

A double-precision version of [renderNextBlock()](#a4ae3716eb0c5e64179c83bed01154722 "Renders the next block of data for this voice.").

Reimplemented in [juce::SamplerVoice](classjuce_1_1SamplerVoice.html#a44b0bb6b17ecf4be444a82f71ab97397).

## [◆](#a33a70893d150c14662154a31fb11a635)setCurrentPlaybackSampleRate()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual void juce::SynthesiserVoice::setCurrentPlaybackSampleRate | ( | double | *newRate* | ) |  | | virtual |

Changes the voice's reference sample rate.

The rate is set so that subclasses know the output rate and can set their pitch accordingly.

This method is called by the synth, and subclasses can access the current rate with the currentSampleRate member.

## [◆](#a47bf30823ba94e3e7c9f9e9a3b2545a6)isPlayingChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | virtual bool juce::SynthesiserVoice::isPlayingChannel | ( | int | *midiChannel* | ) | const | | virtual |

Returns true if the voice is currently playing a sound which is mapped to the given midi channel.

If it's not currently playing, this will return false.

## [◆](#a0770bdaf5aacf79f9a1f1a79130c7800)getSampleRate()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | double juce::SynthesiserVoice::getSampleRate | ( |  | ) | const | | inlinenoexcept |

Returns the current target sample rate at which rendering is being done.

Subclasses may need to know this so that they can pitch things correctly.

## [◆](#a735b1eb79d46c54c3e732a68102a43f9)isKeyDown()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::SynthesiserVoice::isKeyDown | ( |  | ) | const | | inlinenoexcept |

Returns true if the key that triggered this voice is still held down.

Note that the voice may still be playing after the key was released (e.g because the sostenuto pedal is down).

Referenced by [isPlayingButReleased()](#ae6e7a0c3941726debff161c73ac3c28b).

## [◆](#a7442b210df090699471999169ed47493)setKeyDown()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::SynthesiserVoice::setKeyDown | ( | bool | *isNowDown* | ) |  | | inlinenoexcept |

Allows you to modify the flag indicating that the key that triggered this voice is still held down.

See also
:   [isKeyDown](#a735b1eb79d46c54c3e732a68102a43f9 "Returns true if the key that triggered this voice is still held down.")

## [◆](#a23b4664d4c0893bb76ab47c14d6f4ce0)isSustainPedalDown()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::SynthesiserVoice::isSustainPedalDown | ( |  | ) | const | | inlinenoexcept |

Returns true if the sustain pedal is currently active for this voice.

Referenced by [isPlayingButReleased()](#ae6e7a0c3941726debff161c73ac3c28b).

## [◆](#a269e23da2b29d1866ed6eccc06293ea0)setSustainPedalDown()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::SynthesiserVoice::setSustainPedalDown | ( | bool | *isNowDown* | ) |  | | inlinenoexcept |

Modifies the sustain pedal flag.

## [◆](#a04fc5742bbafdfd543dbced2b371b157)isSostenutoPedalDown()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::SynthesiserVoice::isSostenutoPedalDown | ( |  | ) | const | | inlinenoexcept |

Returns true if the sostenuto pedal is currently active for this voice.

Referenced by [isPlayingButReleased()](#ae6e7a0c3941726debff161c73ac3c28b).

## [◆](#a471d864fdab20c98d856948c7feea5b6)setSostenutoPedalDown()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::SynthesiserVoice::setSostenutoPedalDown | ( | bool | *isNowDown* | ) |  | | inlinenoexcept |

Modifies the sostenuto pedal flag.

## [◆](#ae6e7a0c3941726debff161c73ac3c28b)isPlayingButReleased()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::SynthesiserVoice::isPlayingButReleased | ( |  | ) | const | | inlinenoexcept |

Returns true if a voice is sounding in its release phase.

References [isKeyDown()](#a735b1eb79d46c54c3e732a68102a43f9), [isSostenutoPedalDown()](#a04fc5742bbafdfd543dbced2b371b157), [isSustainPedalDown()](#a23b4664d4c0893bb76ab47c14d6f4ce0), and [isVoiceActive()](#ac685e549dca88235c2c7e397fc8afebc).

## [◆](#abedd3e4da03653f13ca425f4465f6920)wasStartedBefore()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::SynthesiserVoice::wasStartedBefore | ( | const [SynthesiserVoice](#a36ca718d5dda1f2f050511a5a7004f95) & | *other* | ) | const | | noexcept |

Returns true if this voice started playing its current note before the other voice did.

References [SynthesiserVoice()](#a36ca718d5dda1f2f050511a5a7004f95).

## [◆](#ab29ff14f5b4cc6da256d5a98c02e12e1)clearCurrentNote()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::SynthesiserVoice::clearCurrentNote | ( |  | ) |  | | protected |

Resets the state of this voice after a sound has finished playing.

The subclass must call this when it finishes playing a note and becomes available to play new ones.

It must either call it in the [stopNote()](#a1191ebd48b56ad94bfc8aee6ddaacfcb "Called to stop a note.") method, or if the voice is tailing off, then it should call it later during the renderNextBlock method, as soon as it finishes its tail-off.

It can also be called at any time during the render callback if the sound happens to have finished, e.g. if it's playing a sample and the sample finishes.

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