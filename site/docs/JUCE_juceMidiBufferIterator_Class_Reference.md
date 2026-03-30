- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1MidiBufferIterator-members.html)

juce::MidiBufferIterator Class Reference

## Detailed Description

An iterator to move over contiguous raw MIDI data, which Allows iterating over a [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events.") using C++11 range-for syntax.

In the following example, we log all three-byte messages in a midi buffer.

void processBlock ([AudioBuffer<float>](classjuce_1_1AudioBuffer.html)&, [MidiBuffer](classjuce_1_1MidiBuffer.html)& midiBuffer) override

{

for (const [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html) metadata : midiBuffer)

if (metadata.numBytes == 3)

[Logger::writeToLog](classjuce_1_1Logger.html#a3432c0fe0d5862abf9825e399ab0380e) (metadata.getMessage().getDescription());

}

[juce::AudioBuffer](classjuce_1_1AudioBuffer.html)

A multi-channel buffer containing floating point audio samples.

**Definition** juce\_AudioSampleBuffer.h:46

[juce::Logger::writeToLog](classjuce_1_1Logger.html#a3432c0fe0d5862abf9825e399ab0380e)

static void JUCE\_CALLTYPE writeToLog(const String &message)

Writes a string to the current logger.

[juce::MidiBuffer](classjuce_1_1MidiBuffer.html)

Holds a sequence of time-stamped midi events.

**Definition** juce\_MidiBuffer.h:164

[juce::MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html)

A view of MIDI message data stored in a contiguous buffer.

**Definition** juce\_MidiBuffer.h:49

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/midi/[juce\_MidiBuffer.h](juce__MidiBuffer_8h.html)

|  |  |
| --- | --- |
| Public Types | |
| using | [difference\_type](#a0ec3a268a80bf2ecdd2cc01e4db2cbd3) = std::iterator\_traits<Ptr>::difference\_type |
| using | [value\_type](#a535806c5af2c3179fdc8629aeb6c1d5e) = [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html) |
| using | [reference](#a1fddadfd046e0288d36fbe3e0ac8fe41) = [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html) |
| using | [pointer](#a0105a1a133700a06669ae04384e8c721) = void |
| using | [iterator\_category](#a8f85d430b94be4787dac4a73370492e6) = std::input\_iterator\_tag |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) ()=default |
|  | [MidiBufferIterator](#a6b58fed8132f029d2f34a1bf92a4a7d2) (const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \*dataIn) noexcept |
|  | Constructs an iterator pointing at the message starting at the byte dataIn. |
| [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) & | [operator++](#a8fb50f8ac15c391780e5cef1a01067ed) () noexcept |
|  | Make this iterator point to the next message in the buffer. |
| [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) | [operator++](#a4cca5185164db0cf84cb82869e6aa325) (int) noexcept |
|  | Create a copy of this object, make this iterator point to the next message in the buffer, then return the copy. |
| bool | [operator==](#a4f1a0dde8b6232ccfdb4f3090434f718) (const [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) &other) const noexcept |
|  | Return true if this iterator points to the same message as another iterator instance, otherwise return false. |
| bool | [operator!=](#a770906420f8e7ea89fd16fab22463ad3) (const [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) &other) const noexcept |
|  | Return false if this iterator points to the same message as another iterator instance, otherwise returns true. |
| [reference](#a1fddadfd046e0288d36fbe3e0ac8fe41) | [operator\*](#a6436d6d72a6d3b5e42b05ce4c65cefbb) () const noexcept |
|  | Return an instance of [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html "A view of MIDI message data stored in a contiguous buffer.") which describes the message to which the iterator is currently pointing. |

## Member Typedef Documentation

## [◆](#a0ec3a268a80bf2ecdd2cc01e4db2cbd3)difference\_type

|  |
| --- |
| using [juce::MidiBufferIterator::difference\_type](#a0ec3a268a80bf2ecdd2cc01e4db2cbd3) = std::iterator\_traits<Ptr>::difference\_type |

## [◆](#a535806c5af2c3179fdc8629aeb6c1d5e)value\_type

|  |
| --- |
| using [juce::MidiBufferIterator::value\_type](#a535806c5af2c3179fdc8629aeb6c1d5e) = [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html) |

## [◆](#a1fddadfd046e0288d36fbe3e0ac8fe41)reference

|  |
| --- |
| using [juce::MidiBufferIterator::reference](#a1fddadfd046e0288d36fbe3e0ac8fe41) = [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html) |

## [◆](#a0105a1a133700a06669ae04384e8c721)pointer

|  |
| --- |
| using [juce::MidiBufferIterator::pointer](#a0105a1a133700a06669ae04384e8c721) = void |

## [◆](#a8f85d430b94be4787dac4a73370492e6)iterator\_category

|  |
| --- |
| using [juce::MidiBufferIterator::iterator\_category](#a8f85d430b94be4787dac4a73370492e6) = std::input\_iterator\_tag |

## Constructors and Destructors

## [◆](#ae86e4654d6bf55b57d83b5fbba9b541a)MidiBufferIterator() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MidiBufferIterator::MidiBufferIterator | ( |  | ) |  | | default |

Referenced by [operator!=()](#a770906420f8e7ea89fd16fab22463ad3), [operator++()](#a8fb50f8ac15c391780e5cef1a01067ed), [operator++()](#a4cca5185164db0cf84cb82869e6aa325), and [operator==()](#a4f1a0dde8b6232ccfdb4f3090434f718).

## [◆](#a6b58fed8132f029d2f34a1bf92a4a7d2)MidiBufferIterator() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::MidiBufferIterator::MidiBufferIterator | ( | const [uint8](namespacejuce.html#ae9bc0769033f3a8baf7195c633eb2789) \* | *dataIn* | ) |  | | inlineexplicitnoexcept |

Constructs an iterator pointing at the message starting at the byte dataIn.

dataIn must point to the start of a valid MIDI message. If it does not, calling other member functions on the iterator will result in undefined behaviour.

## Member Functions

## [◆](#a8fb50f8ac15c391780e5cef1a01067ed)operator++() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) & juce::MidiBufferIterator::operator++ | ( |  | ) |  | | noexcept |

Make this iterator point to the next message in the buffer.

References [MidiBufferIterator()](#ae86e4654d6bf55b57d83b5fbba9b541a).

## [◆](#a4cca5185164db0cf84cb82869e6aa325)operator++() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) juce::MidiBufferIterator::operator++ | ( | int |  | ) |  | | noexcept |

Create a copy of this object, make this iterator point to the next message in the buffer, then return the copy.

References [MidiBufferIterator()](#ae86e4654d6bf55b57d83b5fbba9b541a).

## [◆](#a4f1a0dde8b6232ccfdb4f3090434f718)operator==()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MidiBufferIterator::operator== | ( | const [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) & | *other* | ) | const | | inlinenoexcept |

Return true if this iterator points to the same message as another iterator instance, otherwise return false.

References [MidiBufferIterator()](#ae86e4654d6bf55b57d83b5fbba9b541a).

## [◆](#a770906420f8e7ea89fd16fab22463ad3)operator!=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MidiBufferIterator::operator!= | ( | const [MidiBufferIterator](#ae86e4654d6bf55b57d83b5fbba9b541a) & | *other* | ) | const | | inlinenoexcept |

Return false if this iterator points to the same message as another iterator instance, otherwise returns true.

References [MidiBufferIterator()](#ae86e4654d6bf55b57d83b5fbba9b541a), and [juce::operator==()](namespacejuce.html#ad8f2ae9ddea363b79a3ff5d94d5ba1d9).

## [◆](#a6436d6d72a6d3b5e42b05ce4c65cefbb)operator\*()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [reference](#a1fddadfd046e0288d36fbe3e0ac8fe41) juce::MidiBufferIterator::operator\* | ( |  | ) | const | | noexcept |

Return an instance of [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html "A view of MIDI message data stored in a contiguous buffer.") which describes the message to which the iterator is currently pointing.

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