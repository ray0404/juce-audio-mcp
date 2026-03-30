- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [BytestreamSysexExtractor](classjuce_1_1BytestreamSysexExtractor.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1BytestreamSysexExtractor-members.html)

juce::BytestreamSysexExtractor Class Reference

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiDataConcatenator.h](juce__MidiDataConcatenator_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
| void | [reset](#a0a66e061100afa63691a32b35f9aa44e) () |
| template<typename Callback> | |
| void | [push](#acff16a1ffab85b92a949cbb6503e8afe) ([Span](classjuce_1_1Span.html)< const std::byte > bytes, Callback &&callback) |

## Member Functions

## [◆](#a0a66e061100afa63691a32b35f9aa44e)reset()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::BytestreamSysexExtractor::reset | ( |  | ) |  | | inline |

## [◆](#acff16a1ffab85b92a949cbb6503e8afe)push()

template<typename Callback>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::BytestreamSysexExtractor::push | ( | [Span](classjuce_1_1Span.html)< const std::byte > | *bytes*, | |  |  | Callback && | *callback* ) | | inline |

References [juce::Span< Value, Extent >::data()](classjuce_1_1Span.html#a3f6836204fde5cbb0883fc569782dc3f), [juce::enumerate()](namespacejuce.html#a21e72d722b651b7b2da014254bc51988), [juce::lastSysex](namespacejuce.html#a1163e395d3cf08d9d3e24e4b8bc5780aa828f4fe63c9cd3a57189e79de1496d00), [juce::notSysex](namespacejuce.html#a1163e395d3cf08d9d3e24e4b8bc5780aa6d9a5fdb1fa280b9b7767cd24d0b9980), and [juce::ongoingSysex](namespacejuce.html#a1163e395d3cf08d9d3e24e4b8bc5780aa6cd9f427a4238c512ad3aa630e9bff1a).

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