- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [universal\_midi\_packets](namespacejuce_1_1universal__midi__packets.html)
- [DeviceInfo](structjuce_1_1universal__midi__packets_1_1DeviceInfo.html)

[Public Member Functions](#pub-methods) |
[Static Public Member Functions](#pub-static-methods) |
[Public Attributes](#pub-attribs) |
[Static Public Attributes](#pub-static-attribs) |
[List of all members](structjuce_1_1universal__midi__packets_1_1DeviceInfo-members.html)

juce::universal\_midi\_packets::DeviceInfo Struct Reference

## Detailed Description

Holds MIDI device info that may be required by certain UMP messages and MIDI-CI messages.

---

The documentation for this struct was generated from the following file:

- juce\_audio\_basics/midi/ump/[juce\_UMPDeviceInfo.h](juce__UMPDeviceInfo_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
| bool | [operator==](#a4729cd674a7b64d7f5a6f80d2c7722d7) (const [DeviceInfo](structjuce_1_1universal__midi__packets_1_1DeviceInfo.html) &other) const |
| bool | [operator!=](#af76c1ddc241bf840f555a65b4c01a264) (const [DeviceInfo](structjuce_1_1universal__midi__packets_1_1DeviceInfo.html) &other) const |

|  |  |
| --- | --- |
| Static Public Member Functions | |
| template<typename Archive, typename This> | |
| static auto | [serialise](#affb32f93d7880689ac647103a0454464) (Archive &archive, This &t) |

|  |  |
| --- | --- |
| Public Attributes | |
| std::array< std::byte, 3 > | [manufacturer](#a384b707c3c72798ebc18b55a8a506d61) |
| std::array< std::byte, 2 > | [family](#a96075b09e35c2bc14fc3ae4f9a2791dd) |
|  | LSB first. |
| std::array< std::byte, 2 > | [modelNumber](#a2d36685a82f8bd9b88f2b7b216c7976a) |
|  | LSB first. |
| std::array< std::byte, 4 > | [revision](#a262a42a4712fbb23d90e73c10e02ef2c) |

|  |  |
| --- | --- |
| Static Public Attributes | |
| static constexpr auto | [marshallingVersion](#a2b20022518cf4a1a53b7b5b611e8b561) = std::nullopt |

## Member Functions

## [◆](#a4729cd674a7b64d7f5a6f80d2c7722d7)operator==()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::universal\_midi\_packets::DeviceInfo::operator== | ( | const [DeviceInfo](structjuce_1_1universal__midi__packets_1_1DeviceInfo.html) & | *other* | ) | const | | inline |

## [◆](#af76c1ddc241bf840f555a65b4c01a264)operator!=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::universal\_midi\_packets::DeviceInfo::operator!= | ( | const [DeviceInfo](structjuce_1_1universal__midi__packets_1_1DeviceInfo.html) & | *other* | ) | const | | inline |

## [◆](#affb32f93d7880689ac647103a0454464)serialise()

template<typename Archive, typename This>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | auto juce::universal\_midi\_packets::DeviceInfo::serialise | ( | Archive & | *archive*, | |  |  | This & | *t* ) | | inlinestatic |

References [juce::named()](namespacejuce.html#ac9a20af8eded331eb1798f2e5474b8bc).

## Member Data Documentation

## [◆](#a384b707c3c72798ebc18b55a8a506d61)manufacturer

|  |
| --- |
| std::array<std::byte, 3> juce::universal\_midi\_packets::DeviceInfo::manufacturer |

## [◆](#a96075b09e35c2bc14fc3ae4f9a2791dd)family

|  |
| --- |
| std::array<std::byte, 2> juce::universal\_midi\_packets::DeviceInfo::family |

LSB first.

## [◆](#a2d36685a82f8bd9b88f2b7b216c7976a)modelNumber

|  |
| --- |
| std::array<std::byte, 2> juce::universal\_midi\_packets::DeviceInfo::modelNumber |

LSB first.

## [◆](#a262a42a4712fbb23d90e73c10e02ef2c)revision

|  |
| --- |
| std::array<std::byte, 4> juce::universal\_midi\_packets::DeviceInfo::revision |

## [◆](#a2b20022518cf4a1a53b7b5b611e8b561)marshallingVersion

|  |  |  |
| --- | --- | --- |
| |  | | --- | | auto juce::universal\_midi\_packets::DeviceInfo::marshallingVersion = std::nullopt | | staticconstexpr |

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