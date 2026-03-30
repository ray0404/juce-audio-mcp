- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html)

[Public Attributes](#pub-attribs) |
[List of all members](structjuce_1_1MidiRPNMessage-members.html)

juce::MidiRPNMessage Struct Reference

## Detailed Description

Represents a MIDI RPN (registered parameter number) or NRPN (non-registered parameter number) message.

---

The documentation for this struct was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiRPN.h](juce__MidiRPN_8h.html)

|  |  |
| --- | --- |
| Public Attributes | |
| int | [channel](#aa94df09febd500f52cc3b737deda9ca3) |
|  | Midi channel of the message, in the range 1 to 16. |
| int | [parameterNumber](#ac18b4d4f699d37bad3e5187892f18c97) |
|  | The 14-bit parameter index, in the range 0 to 16383 (0x3fff). |
| int | [value](#ae460d1e33e87eb79e4af48a8b0efc87f) |
|  | The parameter value, in the range 0 to 16383 (0x3fff). |
| bool | [isNRPN](#a6ece38f0979ab2351cd8140c0f55bc89) |
|  | True if this message is an NRPN; false if it is an RPN. |
| bool | [is14BitValue](#a98cebd192db533fd90fbd61cc7e403d2) |
|  | True if the value uses 14-bit resolution (LSB + MSB); false if the value is 7-bit (MSB only). |

## Member Data Documentation

## [◆](#aa94df09febd500f52cc3b737deda9ca3)channel

|  |
| --- |
| int juce::MidiRPNMessage::channel |

Midi channel of the message, in the range 1 to 16.

## [◆](#ac18b4d4f699d37bad3e5187892f18c97)parameterNumber

|  |
| --- |
| int juce::MidiRPNMessage::parameterNumber |

The 14-bit parameter index, in the range 0 to 16383 (0x3fff).

## [◆](#ae460d1e33e87eb79e4af48a8b0efc87f)value

|  |
| --- |
| int juce::MidiRPNMessage::value |

The parameter value, in the range 0 to 16383 (0x3fff).

If the message contains no value LSB, the value will be in the range 0 to 127 (0x7f).

## [◆](#a6ece38f0979ab2351cd8140c0f55bc89)isNRPN

|  |
| --- |
| bool juce::MidiRPNMessage::isNRPN |

True if this message is an NRPN; false if it is an RPN.

## [◆](#a98cebd192db533fd90fbd61cc7e403d2)is14BitValue

|  |
| --- |
| bool juce::MidiRPNMessage::is14BitValue |

True if the value uses 14-bit resolution (LSB + MSB); false if the value is 7-bit (MSB only).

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