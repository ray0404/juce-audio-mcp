- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiRPNDetector](classjuce_1_1MidiRPNDetector.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MidiRPNDetector-members.html)

juce::MidiRPNDetector Class Reference

## Detailed Description

Parses a stream of MIDI data to assemble RPN and NRPN messages from their constituent MIDI CC messages.

The detector uses the following parsing rules: the parameter number LSB/MSB can be sent/received in either order and must both come before the parameter value; for the parameter value, LSB always has to be sent/received before the value MSB, otherwise it will be treated as 7-bit (MSB only).

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiRPN.h](juce__MidiRPN_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiRPNDetector](#a9df7f8cc06c75023dc7ab132ca86871d) () noexcept=default |
|  | Constructor. |
|  | [~MidiRPNDetector](#a3e29bded7037f2eb6c29b44ae240817a) () noexcept=default |
|  | Destructor. |
| void | [reset](#a84592476b529f58abe00a9a594b49059) () noexcept |
|  | Resets the RPN detector's internal state, so that it forgets about previously received MIDI CC messages. |
| bool | [parseControllerMessage](#a6575603c48d2284d6b178901b9e34cff) (int midiChannel, int controllerNumber, int controllerValue, [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html) &result) noexcept |
| std::optional< [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html) > | [tryParse](#a9075633e8c539c5cf5851da2af13b294) (int midiChannel, int controllerNumber, int controllerValue) |
|  | Takes the next in a stream of incoming MIDI CC messages and returns a [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html "Represents a MIDI RPN (registered parameter number) or NRPN (non-registered parameter number) message...") if the current message produces a well-formed RPN or NRPN. |

## Constructors and Destructors

## [◆](#a9df7f8cc06c75023dc7ab132ca86871d)MidiRPNDetector()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MidiRPNDetector::MidiRPNDetector | ( |  | ) |  | | defaultnoexcept |

Constructor.

Referenced by [~MidiRPNDetector()](#a3e29bded7037f2eb6c29b44ae240817a).

## [◆](#a3e29bded7037f2eb6c29b44ae240817a)~MidiRPNDetector()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MidiRPNDetector::~MidiRPNDetector | ( |  | ) |  | | defaultnoexcept |

Destructor.

References [MidiRPNDetector()](#a9df7f8cc06c75023dc7ab132ca86871d).

## Member Functions

## [◆](#a84592476b529f58abe00a9a594b49059)reset()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::MidiRPNDetector::reset | ( |  | ) |  | | noexcept |

Resets the RPN detector's internal state, so that it forgets about previously received MIDI CC messages.

References [reset()](#a84592476b529f58abe00a9a594b49059).

Referenced by [reset()](#a84592476b529f58abe00a9a594b49059).

## [◆](#a6575603c48d2284d6b178901b9e34cff)parseControllerMessage()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::MidiRPNDetector::parseControllerMessage | ( | int | *midiChannel*, | |  |  | int | *controllerNumber*, | |  |  | int | *controllerValue*, | |  |  | [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html) & | *result* ) | | noexcept |

See also
:   [tryParse()](#a9075633e8c539c5cf5851da2af13b294 "Takes the next in a stream of incoming MIDI CC messages and returns a MidiRPNMessage if the current m...")

References [parseControllerMessage()](#a6575603c48d2284d6b178901b9e34cff).

Referenced by [parseControllerMessage()](#a6575603c48d2284d6b178901b9e34cff).

## [◆](#a9075633e8c539c5cf5851da2af13b294)tryParse()

|  |  |  |  |
| --- | --- | --- | --- |
| std::optional< [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html) > juce::MidiRPNDetector::tryParse | ( | int | *midiChannel*, |
|  |  | int | *controllerNumber*, |
|  |  | int | *controllerValue* ) |

Takes the next in a stream of incoming MIDI CC messages and returns a [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html "Represents a MIDI RPN (registered parameter number) or NRPN (non-registered parameter number) message...") if the current message produces a well-formed RPN or NRPN.

Note that senders are expected to send the MSB before the LSB, but senders are not required to send a LSB at all. Therefore, [tryParse()](#a9075633e8c539c5cf5851da2af13b294 "Takes the next in a stream of incoming MIDI CC messages and returns a MidiRPNMessage if the current m...") will return a non-null optional on all MSB messages (provided a parameter number has been set), and will also return a non-null optional for each LSB that follows the initial MSB.

This behaviour allows senders to transmit a single MSB followed by multiple LSB messages to facilitate fine-tuning of parameters.

The result of parsing a MSB will always be a 7-bit value. The result of parsing a LSB that follows an MSB will always be a 14-bit value.

References [tryParse()](#a9075633e8c539c5cf5851da2af13b294).

Referenced by [tryParse()](#a9075633e8c539c5cf5851da2af13b294).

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