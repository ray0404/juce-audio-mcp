- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPEValue](classjuce_1_1MPEValue.html)

[Public Member Functions](#pub-methods) |
[Static Public Member Functions](#pub-static-methods) |
[List of all members](classjuce_1_1MPEValue-members.html)

juce::MPEValue Class Reference

## Detailed Description

This class represents a single value for any of the MPE dimensions of control.

It supports values with 7-bit or 14-bit resolutions (corresponding to 1 or 2 MIDI bytes, respectively). It also offers helper functions to query the value in a variety of representations that can be useful in an audio or MIDI context.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPEValue.h](juce__MPEValue_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) () noexcept |
|  | Default constructor. |
| int | [as7BitInt](#ac74b5234003efbaa6212c49140da2ee4) () const noexcept |
|  | Retrieves the current value as an integer between 0 and 127. |
| int | [as14BitInt](#acb47f94fd472b8c921d7419cadd1202f) () const noexcept |
|  | Retrieves the current value as an integer between 0 and 16383. |
| float | [asSignedFloat](#a0d5e8d1f5dd0dd689150faefc679d3f8) () const noexcept |
|  | Retrieves the current value mapped to a float between -1.0f and 1.0f. |
| float | [asUnsignedFloat](#aa2102e744a94a08f9b6c7034883da359) () const noexcept |
|  | Retrieves the current value mapped to a float between 0.0f and 1.0f. |
| bool | [operator==](#a68e5c6de5d95c246e3cb1c62c4b17732) (const [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) &other) const noexcept |
|  | Returns true if two values are equal. |
| bool | [operator!=](#af62938271a3b634679b07b17864ac01f) (const [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) &other) const noexcept |
|  | Returns true if two values are not equal. |

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) | [from7BitInt](#abc6ad8c693d57cfd2f54337aad0df0b9) (int value) noexcept |
|  | Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") from an integer between 0 and 127 (using 7-bit precision). |
| static [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) | [from14BitInt](#aa484ba29d693b1ea5671e17b0f797ca6) (int value) noexcept |
|  | Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") from an integer between 0 and 16383 (using 14-bit precision). |
| static [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) | [fromUnsignedFloat](#a5679608072026dd1b4e1c0bc5467c658) (float value) noexcept |
|  | Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") from a float between 0.0f and 1.0f. |
| static [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) | [fromSignedFloat](#a994b9e71b534be294c2f6b1784b2c617) (float value) noexcept |
|  | Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") from a float between -1.0f and 1.0f. |
| static [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) | [centreValue](#a26ea99fd69867275b59017b990cc1b8f) () noexcept |
|  | Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") corresponding to the centre value. |
| static [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) | [minValue](#a03b44b4cab2b6a25c2273e7503217650) () noexcept |
|  | Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") corresponding to the minimum value. |
| static [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) | [maxValue](#a6f9c3039f58d1c9d18066daeaddd712a) () noexcept |
|  | Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") corresponding to the maximum value. |

## Constructors and Destructors

## [◆](#aa269d93e8ca02a2d3c4d7d9a43811d6c)MPEValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MPEValue::MPEValue | ( |  | ) |  | | noexcept |

Default constructor.

Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") corresponding to the centre value.

Referenced by [centreValue()](#a26ea99fd69867275b59017b990cc1b8f), [from14BitInt()](#aa484ba29d693b1ea5671e17b0f797ca6), [from7BitInt()](#abc6ad8c693d57cfd2f54337aad0df0b9), [fromSignedFloat()](#a994b9e71b534be294c2f6b1784b2c617), [fromUnsignedFloat()](#a5679608072026dd1b4e1c0bc5467c658), [maxValue()](#a6f9c3039f58d1c9d18066daeaddd712a), [minValue()](#a03b44b4cab2b6a25c2273e7503217650), [operator!=()](#af62938271a3b634679b07b17864ac01f), and [operator==()](#a68e5c6de5d95c246e3cb1c62c4b17732).

## Member Functions

## [◆](#abc6ad8c693d57cfd2f54337aad0df0b9)from7BitInt()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) juce::MPEValue::from7BitInt | ( | int | *value* | ) |  | | staticnoexcept |

Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") from an integer between 0 and 127 (using 7-bit precision).

References [from7BitInt()](#abc6ad8c693d57cfd2f54337aad0df0b9), and [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

Referenced by [from7BitInt()](#abc6ad8c693d57cfd2f54337aad0df0b9).

## [◆](#aa484ba29d693b1ea5671e17b0f797ca6)from14BitInt()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) juce::MPEValue::from14BitInt | ( | int | *value* | ) |  | | staticnoexcept |

Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") from an integer between 0 and 16383 (using 14-bit precision).

References [from14BitInt()](#aa484ba29d693b1ea5671e17b0f797ca6), and [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

Referenced by [from14BitInt()](#aa484ba29d693b1ea5671e17b0f797ca6).

## [◆](#a5679608072026dd1b4e1c0bc5467c658)fromUnsignedFloat()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) juce::MPEValue::fromUnsignedFloat | ( | float | *value* | ) |  | | staticnoexcept |

Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") from a float between 0.0f and 1.0f.

References [fromUnsignedFloat()](#a5679608072026dd1b4e1c0bc5467c658), and [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

Referenced by [fromUnsignedFloat()](#a5679608072026dd1b4e1c0bc5467c658).

## [◆](#a994b9e71b534be294c2f6b1784b2c617)fromSignedFloat()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) juce::MPEValue::fromSignedFloat | ( | float | *value* | ) |  | | staticnoexcept |

Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") from a float between -1.0f and 1.0f.

References [fromSignedFloat()](#a994b9e71b534be294c2f6b1784b2c617), and [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

Referenced by [fromSignedFloat()](#a994b9e71b534be294c2f6b1784b2c617).

## [◆](#a26ea99fd69867275b59017b990cc1b8f)centreValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) juce::MPEValue::centreValue | ( |  | ) |  | | staticnoexcept |

Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") corresponding to the centre value.

References [centreValue()](#a26ea99fd69867275b59017b990cc1b8f), and [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

Referenced by [centreValue()](#a26ea99fd69867275b59017b990cc1b8f).

## [◆](#a03b44b4cab2b6a25c2273e7503217650)minValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) juce::MPEValue::minValue | ( |  | ) |  | | staticnoexcept |

Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") corresponding to the minimum value.

References [minValue()](#a03b44b4cab2b6a25c2273e7503217650), and [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

Referenced by [minValue()](#a03b44b4cab2b6a25c2273e7503217650).

## [◆](#a6f9c3039f58d1c9d18066daeaddd712a)maxValue()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) juce::MPEValue::maxValue | ( |  | ) |  | | staticnoexcept |

Constructs an [MPEValue](classjuce_1_1MPEValue.html "This class represents a single value for any of the MPE dimensions of control.") corresponding to the maximum value.

References [maxValue()](#a6f9c3039f58d1c9d18066daeaddd712a), and [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

Referenced by [maxValue()](#a6f9c3039f58d1c9d18066daeaddd712a).

## [◆](#ac74b5234003efbaa6212c49140da2ee4)as7BitInt()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPEValue::as7BitInt | ( |  | ) | const | | noexcept |

Retrieves the current value as an integer between 0 and 127.

Information will be lost if the value was initialised with a precision higher than 7-bit.

References [as7BitInt()](#ac74b5234003efbaa6212c49140da2ee4).

Referenced by [as7BitInt()](#ac74b5234003efbaa6212c49140da2ee4).

## [◆](#acb47f94fd472b8c921d7419cadd1202f)as14BitInt()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPEValue::as14BitInt | ( |  | ) | const | | noexcept |

Retrieves the current value as an integer between 0 and 16383.

Resolution will be lost if the value was initialised with a precision higher than 14-bit.

References [as14BitInt()](#acb47f94fd472b8c921d7419cadd1202f).

Referenced by [as14BitInt()](#acb47f94fd472b8c921d7419cadd1202f).

## [◆](#a0d5e8d1f5dd0dd689150faefc679d3f8)asSignedFloat()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | float juce::MPEValue::asSignedFloat | ( |  | ) | const | | noexcept |

Retrieves the current value mapped to a float between -1.0f and 1.0f.

References [asSignedFloat()](#a0d5e8d1f5dd0dd689150faefc679d3f8).

Referenced by [asSignedFloat()](#a0d5e8d1f5dd0dd689150faefc679d3f8).

## [◆](#aa2102e744a94a08f9b6c7034883da359)asUnsignedFloat()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | float juce::MPEValue::asUnsignedFloat | ( |  | ) | const | | noexcept |

Retrieves the current value mapped to a float between 0.0f and 1.0f.

References [asUnsignedFloat()](#aa2102e744a94a08f9b6c7034883da359).

Referenced by [asUnsignedFloat()](#aa2102e744a94a08f9b6c7034883da359).

## [◆](#a68e5c6de5d95c246e3cb1c62c4b17732)operator==()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEValue::operator== | ( | const [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) & | *other* | ) | const | | noexcept |

Returns true if two values are equal.

References [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

## [◆](#af62938271a3b634679b07b17864ac01f)operator!=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEValue::operator!= | ( | const [MPEValue](#aa269d93e8ca02a2d3c4d7d9a43811d6c) & | *other* | ) | const | | noexcept |

Returns true if two values are not equal.

References [MPEValue()](#aa269d93e8ca02a2d3c4d7d9a43811d6c).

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