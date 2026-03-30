- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiDataConcatenator](classjuce_1_1MidiDataConcatenator.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MidiDataConcatenator-members.html)

juce::MidiDataConcatenator Class Reference

## Detailed Description

Helper class that takes chunks of incoming midi bytes, packages them into messages, and dispatches them to a midi callback.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiDataConcatenator.h](juce__MidiDataConcatenator_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiDataConcatenator](#a5fb383480b2a7da305509ec48c601a44) (int initialBufferSize) |
|  | [MidiDataConcatenator](#a685236587e4d4dae8f820f12dc4edf47) (MidiDataConcatenator &&) noexcept=default |
| [MidiDataConcatenator](#a5fb383480b2a7da305509ec48c601a44) & | [operator=](#abdc81ff15ab8095898d24d3246c5c8f7) ([MidiDataConcatenator](#a5fb383480b2a7da305509ec48c601a44) &&) noexcept=default |
| void | [reset](#a8c8e3fba3d1c331cdc9ecc6e1def15b0) () |
| template<typename UserDataType, typename CallbackType> | |
| void | [pushMidiData](#a94c40c5616b34ba1ebee7669a93576b1) ([Span](classjuce_1_1Span.html)< const std::byte > bytes, double time, UserDataType \*input, CallbackType &callback) |
| template<typename UserDataType, typename CallbackType> | |
| void | [pushMidiData](#a2f6a1d2199b7ce22c13b320ba151e973) (const void \*inputData, int numBytes, double time, UserDataType \*input, CallbackType &callback) |

## Constructors and Destructors

## [◆](#a5fb383480b2a7da305509ec48c601a44)MidiDataConcatenator() [1/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::MidiDataConcatenator::MidiDataConcatenator | ( | int | *initialBufferSize* | ) |  | | inline |

Referenced by [MidiDataConcatenator()](#a685236587e4d4dae8f820f12dc4edf47), and [operator=()](#abdc81ff15ab8095898d24d3246c5c8f7).

## [◆](#a685236587e4d4dae8f820f12dc4edf47)MidiDataConcatenator() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::MidiDataConcatenator::MidiDataConcatenator | ( | MidiDataConcatenator && |  | ) |  | | defaultnoexcept |

References [MidiDataConcatenator()](#a5fb383480b2a7da305509ec48c601a44).

## Member Functions

## [◆](#abdc81ff15ab8095898d24d3246c5c8f7)operator=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiDataConcatenator](#a5fb383480b2a7da305509ec48c601a44) & juce::MidiDataConcatenator::operator= | ( | [MidiDataConcatenator](#a5fb383480b2a7da305509ec48c601a44) && |  | ) |  | | defaultnoexcept |

References [MidiDataConcatenator()](#a5fb383480b2a7da305509ec48c601a44).

## [◆](#a8c8e3fba3d1c331cdc9ecc6e1def15b0)reset()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MidiDataConcatenator::reset | ( |  | ) |  | | inline |

References [reset()](#a8c8e3fba3d1c331cdc9ecc6e1def15b0).

Referenced by [reset()](#a8c8e3fba3d1c331cdc9ecc6e1def15b0).

## [◆](#a94c40c5616b34ba1ebee7669a93576b1)pushMidiData() [1/2]

template<typename UserDataType, typename CallbackType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MidiDataConcatenator::pushMidiData | ( | [Span](classjuce_1_1Span.html)< const std::byte > | *bytes*, | |  |  | double | *time*, | |  |  | UserDataType \* | *input*, | |  |  | CallbackType & | *callback* ) | | inline |

References [juce::Span< Value, Extent >::begin()](classjuce_1_1Span.html#a3e5dbb3f1003d3936b2e0ebfcae54d02), [juce::Span< Value, Extent >::data()](classjuce_1_1Span.html#a3f6836204fde5cbb0883fc569782dc3f), [juce::Span< Value, Extent >::end()](classjuce_1_1Span.html#a407ab08746bc58e085c757be7c655ff9), [jassertfalse](juce__PlatformDefs_8h.html#adc044ce5efecbecf2f5a44cd00db67b3), [juce::lastSysex](namespacejuce.html#a1163e395d3cf08d9d3e24e4b8bc5780aa828f4fe63c9cd3a57189e79de1496d00), [juce::notSysex](namespacejuce.html#a1163e395d3cf08d9d3e24e4b8bc5780aa6d9a5fdb1fa280b9b7767cd24d0b9980), [juce::ongoingSysex](namespacejuce.html#a1163e395d3cf08d9d3e24e4b8bc5780aa6cd9f427a4238c512ad3aa630e9bff1a), and [juce::unalignedPointerCast()](namespacejuce.html#aa7136f7df4adeb0b328b6c07d71da3d0).

Referenced by [pushMidiData()](#a2f6a1d2199b7ce22c13b320ba151e973).

## [◆](#a2f6a1d2199b7ce22c13b320ba151e973)pushMidiData() [2/2]

template<typename UserDataType, typename CallbackType>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::MidiDataConcatenator::pushMidiData | ( | const void \* | *inputData*, | |  |  | int | *numBytes*, | |  |  | double | *time*, | |  |  | UserDataType \* | *input*, | |  |  | CallbackType & | *callback* ) | | inline |

References [pushMidiData()](#a94c40c5616b34ba1ebee7669a93576b1).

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