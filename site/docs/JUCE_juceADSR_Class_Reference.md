- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [ADSR](classjuce_1_1ADSR.html)

[Classes](#nested-classes) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1ADSR-members.html)

juce::ADSR Class Reference

## Detailed Description

A very simple [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") envelope class.

To use it, call [setSampleRate()](#a062e8fffe5f5c4fdc9c9c441fdd734e9 "Sets the sample rate that will be used for the envelope.") with the current sample rate and give it some parameters with [setParameters()](#a4c46d7d12f594059a1177905ccde95c9 "Sets the parameters that will be used by an ADSR object.") then call [getNextSample()](#a3918bbb2dec4d7ec31a9952389dec21d "Returns the next sample value for an ADSR object.") to get the envelope value to be applied to each audio sample or [applyEnvelopeToBuffer()](#ae929532a0f6f8d5e891e6cadc923c665 "This method will conveniently apply the next numSamples number of envelope values to an AudioBuffer.") to apply the envelope to a whole buffer.

Do not change the parameters during playback. If you change the parameters before the release stage has completed then you must call [reset()](#a36972cdcd3d59087ab0aafb08fc92842 "Resets the envelope to an idle state.") before the next call to [noteOn()](#ad29a470d9ba459232e188828003c580e "Starts the attack phase of the envelope.").

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/utilities/[juce\_ADSR.h](juce__ADSR_8h.html)

|  |  |
| --- | --- |
| Classes | |
| struct | [Parameters](structjuce_1_1ADSR_1_1Parameters.html) |
|  | Holds the parameters being used by an [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") object. [More...](structjuce_1_1ADSR_1_1Parameters.html#details) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [ADSR](#afa6c85d507c64f33372f7f5eb4baa810) () |
| void | [setParameters](#a4c46d7d12f594059a1177905ccde95c9) (const [Parameters](structjuce_1_1ADSR_1_1Parameters.html) &newParameters) |
|  | Sets the parameters that will be used by an [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") object. |
| const [Parameters](structjuce_1_1ADSR_1_1Parameters.html) & | [getParameters](#adb328b9f859b2cc4da48b9b8f24a8f19) () const noexcept |
|  | Returns the parameters currently being used by an [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") object. |
| bool | [isActive](#a35b5a6c4fcac39eee35ebaf3d1d3973e) () const noexcept |
|  | Returns true if the envelope is in its attack, decay, sustain or release stage. |
| void | [setSampleRate](#a062e8fffe5f5c4fdc9c9c441fdd734e9) (double newSampleRate) noexcept |
|  | Sets the sample rate that will be used for the envelope. |
| void | [reset](#a36972cdcd3d59087ab0aafb08fc92842) () noexcept |
|  | Resets the envelope to an idle state. |
| void | [noteOn](#ad29a470d9ba459232e188828003c580e) () noexcept |
|  | Starts the attack phase of the envelope. |
| void | [noteOff](#a1743fa591f77ae02504b2fdc4f1a0016) () noexcept |
|  | Starts the release phase of the envelope. |
| float | [getNextSample](#a3918bbb2dec4d7ec31a9952389dec21d) () noexcept |
|  | Returns the next sample value for an [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") object. |
| template<typename FloatType> | |
| void | [applyEnvelopeToBuffer](#ae929532a0f6f8d5e891e6cadc923c665) ([AudioBuffer](classjuce_1_1AudioBuffer.html)< FloatType > &buffer, int startSample, int numSamples) |
|  | This method will conveniently apply the next numSamples number of envelope values to an [AudioBuffer](classjuce_1_1AudioBuffer.html "A multi-channel buffer containing floating point audio samples."). |

## Constructors and Destructors

## [◆](#afa6c85d507c64f33372f7f5eb4baa810)ADSR()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::ADSR::ADSR | ( |  | ) |  | | inline |

## Member Functions

## [◆](#a4c46d7d12f594059a1177905ccde95c9)setParameters()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ADSR::setParameters | ( | const [Parameters](structjuce_1_1ADSR_1_1Parameters.html) & | *newParameters* | ) |  | | inline |

Sets the parameters that will be used by an [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") object.

You must have called [setSampleRate()](#a062e8fffe5f5c4fdc9c9c441fdd734e9 "Sets the sample rate that will be used for the envelope.") with the correct sample rate before this otherwise the values may be incorrect!

See also
:   [getParameters](#adb328b9f859b2cc4da48b9b8f24a8f19 "Returns the parameters currently being used by an ADSR object.")

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

## [◆](#adb328b9f859b2cc4da48b9b8f24a8f19)getParameters()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | const [Parameters](structjuce_1_1ADSR_1_1Parameters.html) & juce::ADSR::getParameters | ( |  | ) | const | | inlinenoexcept |

Returns the parameters currently being used by an [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") object.

See also
:   [setParameters](#a4c46d7d12f594059a1177905ccde95c9 "Sets the parameters that will be used by an ADSR object.")

## [◆](#a35b5a6c4fcac39eee35ebaf3d1d3973e)isActive()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::ADSR::isActive | ( |  | ) | const | | inlinenoexcept |

Returns true if the envelope is in its attack, decay, sustain or release stage.

## [◆](#a062e8fffe5f5c4fdc9c9c441fdd734e9)setSampleRate()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ADSR::setSampleRate | ( | double | *newSampleRate* | ) |  | | inlinenoexcept |

Sets the sample rate that will be used for the envelope.

This must be called before the [getNextSample()](#a3918bbb2dec4d7ec31a9952389dec21d "Returns the next sample value for an ADSR object.") or [setParameters()](#a4c46d7d12f594059a1177905ccde95c9 "Sets the parameters that will be used by an ADSR object.") methods.

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

## [◆](#a36972cdcd3d59087ab0aafb08fc92842)reset()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::ADSR::reset | ( |  | ) |  | | inlinenoexcept |

Resets the envelope to an idle state.

Referenced by [noteOff()](#a1743fa591f77ae02504b2fdc4f1a0016).

## [◆](#ad29a470d9ba459232e188828003c580e)noteOn()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::ADSR::noteOn | ( |  | ) |  | | inlinenoexcept |

Starts the attack phase of the envelope.

## [◆](#a1743fa591f77ae02504b2fdc4f1a0016)noteOff()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::ADSR::noteOff | ( |  | ) |  | | inlinenoexcept |

Starts the release phase of the envelope.

References [reset()](#a36972cdcd3d59087ab0aafb08fc92842).

## [◆](#a3918bbb2dec4d7ec31a9952389dec21d)getNextSample()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | float juce::ADSR::getNextSample | ( |  | ) |  | | inlinenoexcept |

Returns the next sample value for an [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") object.

See also
:   [applyEnvelopeToBuffer](#ae929532a0f6f8d5e891e6cadc923c665 "This method will conveniently apply the next numSamples number of envelope values to an AudioBuffer.")

Referenced by [applyEnvelopeToBuffer()](#ae929532a0f6f8d5e891e6cadc923c665).

## [◆](#ae929532a0f6f8d5e891e6cadc923c665)applyEnvelopeToBuffer()

template<typename FloatType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::ADSR::applyEnvelopeToBuffer | ( | [AudioBuffer](classjuce_1_1AudioBuffer.html)< FloatType > & | *buffer*, | |  |  | int | *startSample*, | |  |  | int | *numSamples* ) | | inline |

This method will conveniently apply the next numSamples number of envelope values to an [AudioBuffer](classjuce_1_1AudioBuffer.html "A multi-channel buffer containing floating point audio samples.").

See also
:   [getNextSample](#a3918bbb2dec4d7ec31a9952389dec21d "Returns the next sample value for an ADSR object.")

References [juce::AudioBuffer< Type >::applyGain()](classjuce_1_1AudioBuffer.html#af94d604ed2443d6a064c5e485acb9696), [juce::AudioBuffer< Type >::clear()](classjuce_1_1AudioBuffer.html#a5f4c9ee4ad7a0f02edb709ab22bcdd61), [getNextSample()](#a3918bbb2dec4d7ec31a9952389dec21d), [juce::AudioBuffer< Type >::getNumChannels()](classjuce_1_1AudioBuffer.html#a552d5869a1380d2be8bd144dd1328a28), [juce::AudioBuffer< Type >::getNumSamples()](classjuce_1_1AudioBuffer.html#a5bb7bb4739da628356e85e02f2e82eb5), [juce::AudioBuffer< Type >::getWritePointer()](classjuce_1_1AudioBuffer.html#a44a51d08dcb5ce768fa34bbd39eac91c), and [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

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