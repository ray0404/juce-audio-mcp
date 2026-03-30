- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiRPNGenerator](classjuce_1_1MidiRPNGenerator.html)

[Static Public Member Functions](#pub-static-methods) |
[List of all members](classjuce_1_1MidiRPNGenerator-members.html)

juce::MidiRPNGenerator Class Reference

## Detailed Description

Generates an appropriate sequence of MIDI CC messages to represent an RPN or NRPN message.

This sequence (as a [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events.")) can then be directly sent to a [MidiOutput](classjuce_1_1MidiOutput.html "Represents a midi output device using the old bytestream format.").

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiRPN.h](juce__MidiRPN_8h.html)

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [generate](#afc55609c38c4f3f2ff82aeb01f18ba6f) ([MidiRPNMessage](structjuce_1_1MidiRPNMessage.html) message) |
|  | Generates a MIDI sequence representing the given RPN or NRPN message. |
| static [MidiBuffer](classjuce_1_1MidiBuffer.html) | [generate](#abdd81fa86692eec5f4f5abc15d3e4c54) (int channel, int parameterNumber, int value, bool isNRPN=false, bool use14BitValue=true) |
|  | Generates a MIDI sequence representing an RPN or NRPN message with the given parameters. |

## Member Functions

## [◆](#afc55609c38c4f3f2ff82aeb01f18ba6f)generate() [1/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MidiRPNGenerator::generate | ( | [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html) | *message* | ) |  | | static |

Generates a MIDI sequence representing the given RPN or NRPN message.

## [◆](#abdd81fa86692eec5f4f5abc15d3e4c54)generate() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [MidiBuffer](classjuce_1_1MidiBuffer.html) juce::MidiRPNGenerator::generate | ( | int | *channel*, | |  |  | int | *parameterNumber*, | |  |  | int | *value*, | |  |  | bool | *isNRPN* = false, | |  |  | bool | *use14BitValue* = true ) | | static |

Generates a MIDI sequence representing an RPN or NRPN message with the given parameters.

Parameters
:   |  |  |
    | --- | --- |
    | channel | The MIDI channel of the RPN/NRPN message. |
    | parameterNumber | The parameter number, in the range 0 to 16383. |
    | value | The parameter value, in the range 0 to 16383, or in the range 0 to 127 if sendAs14BitValue is false. |
    | isNRPN | Whether you need a MIDI RPN or NRPN sequence (RPN is default). |
    | use14BitValue | If true (default), the value will have 14-bit precision (two MIDI bytes). If false, instead the value will have 7-bit precision (a single MIDI byte). |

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