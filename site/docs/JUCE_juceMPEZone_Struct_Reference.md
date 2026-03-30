- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [MPEZone](structjuce_1_1MPEZone.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[Static Public Member Functions](#pub-static-methods) |
[Public Attributes](#pub-attribs) |
[Static Public Attributes](#pub-static-attribs) |
[List of all members](structjuce_1_1MPEZone-members.html)

juce::MPEZone Struct Reference

## Detailed Description

This struct represents an MPE zone.

It can either be a lower or an upper zone, where:

- A lower zone encompasses master channel 1 and an arbitrary number of ascending MIDI channels, increasing from channel 2.
- An upper zone encompasses master channel 16 and an arbitrary number of descending MIDI channels, decreasing from channel 15.

It also defines a pitchbend range (in semitones) to be applied for per-note pitchbends and master pitchbends, respectively.

---

The documentation for this struct was generated from the following file:

- juce\_audio\_basics/mpe/[juce\_MPEZoneLayout.h](juce__MPEZoneLayout_8h.html)

|  |  |
| --- | --- |
| Public Types | |
| enum class | [Type](#ab306f10e66f263c9c7974a82a1e5664d) { [lower](#ab306f10e66f263c9c7974a82a1e5664da81e073b428b50247daba38531dcf412a) , [upper](#ab306f10e66f263c9c7974a82a1e5664da0122b4c2c01ee1c698ecc309d2b8eb5a) } |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [MPEZone](#af520a661494cfb476770cbafbccd0152) ()=default |
|  | [MPEZone](#a755e757ff0330e6a9f93e5f0305facb1) ([Type](#ab306f10e66f263c9c7974a82a1e5664d) type, int memberChannels=0, int perNotePitchbend=48, int masterPitchbend=2) |
| bool | [isLowerZone](#a6e39e157e5264081dc7d32f6cde2b276) () const noexcept |
| bool | [isUpperZone](#a93728401fee4b5f8197224ee21868e11) () const noexcept |
| bool | [isActive](#a0253c8aa0f97cc8d3899375a0a1e6991) () const noexcept |
| int | [getMasterChannel](#a312590d37be92410ecbecb693d42c9e9) () const noexcept |
| int | [getFirstMemberChannel](#a8fa9f219e4177e525c53470881115ffa) () const noexcept |
| int | [getLastMemberChannel](#a5d0370b0cd204c4efaad34b5565fd252) () const noexcept |
| bool | [isUsingChannelAsMemberChannel](#a957599ff114210f5dd3f8a43afdb34ac) (int channel) const noexcept |
| bool | [isUsing](#a238cdf1f03c4f66a5debd7e47f3116c0) (int channel) const noexcept |
| bool | [operator==](#a2229f25130e9220d0522ec8ddc8c00f9) (const [MPEZone](#af520a661494cfb476770cbafbccd0152) &other) const |
| bool | [operator!=](#a661f6142c7ded0016afc2417fbe90a4a) (const [MPEZone](#af520a661494cfb476770cbafbccd0152) &other) const |

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static auto | [tie](#a8875e27b496b1b3d13c108a207ef6c4e) (const [MPEZone](#af520a661494cfb476770cbafbccd0152) &z) |

|  |  |
| --- | --- |
| Public Attributes | |
| [Type](#ab306f10e66f263c9c7974a82a1e5664d) | [zoneType](#a25be9186eb6009b8b997093f38b77e95) = [Type::lower](#ab306f10e66f263c9c7974a82a1e5664da81e073b428b50247daba38531dcf412a) |
| int | [numMemberChannels](#ac7b86a4d4cd4cd56e354273b6c62c139) = 0 |
| int | [perNotePitchbendRange](#a278920681009795d683691488f98b31b) = 48 |
| int | [masterPitchbendRange](#a01fe8e07414be35692af5d765464e027) = 2 |

|  |  |
| --- | --- |
| Static Public Attributes | |
| static constexpr int | [lowerZoneMasterChannel](#a16c2c6ca03d48a0df02039207f7581d2) = 1 |
| static constexpr int | [upperZoneMasterChannel](#a0489fa42cb8a47691e58642381e86bdf) = 16 |

## Member Enums

## [◆](#ab306f10e66f263c9c7974a82a1e5664d)Type

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::MPEZone::Type](#ab306f10e66f263c9c7974a82a1e5664d) | | strong |

| Enumerator | |
| --- | --- |
| lower |  |
| upper |  |

## Constructors and Destructors

## [◆](#af520a661494cfb476770cbafbccd0152)MPEZone() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::MPEZone::MPEZone | ( |  | ) |  | | default |

Referenced by [operator!=()](#a661f6142c7ded0016afc2417fbe90a4a), [operator==()](#a2229f25130e9220d0522ec8ddc8c00f9), and [tie()](#a8875e27b496b1b3d13c108a207ef6c4e).

## [◆](#a755e757ff0330e6a9f93e5f0305facb1)MPEZone() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::MPEZone::MPEZone | ( | [Type](#ab306f10e66f263c9c7974a82a1e5664d) | *type*, | |  |  | int | *memberChannels* = 0, | |  |  | int | *perNotePitchbend* = 48, | |  |  | int | *masterPitchbend* = 2 ) | | inline |

References [masterPitchbendRange](#a01fe8e07414be35692af5d765464e027), [numMemberChannels](#ac7b86a4d4cd4cd56e354273b6c62c139), [perNotePitchbendRange](#a278920681009795d683691488f98b31b), and [zoneType](#a25be9186eb6009b8b997093f38b77e95).

## Member Functions

## [◆](#a6e39e157e5264081dc7d32f6cde2b276)isLowerZone()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPEZone::isLowerZone | ( |  | ) | const | | inlinenoexcept |

References [lower](#ab306f10e66f263c9c7974a82a1e5664da81e073b428b50247daba38531dcf412a), and [zoneType](#a25be9186eb6009b8b997093f38b77e95).

Referenced by [getFirstMemberChannel()](#a8fa9f219e4177e525c53470881115ffa), [getLastMemberChannel()](#a5d0370b0cd204c4efaad34b5565fd252), [getMasterChannel()](#a312590d37be92410ecbecb693d42c9e9), and [isUsingChannelAsMemberChannel()](#a957599ff114210f5dd3f8a43afdb34ac).

## [◆](#a93728401fee4b5f8197224ee21868e11)isUpperZone()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPEZone::isUpperZone | ( |  | ) | const | | inlinenoexcept |

References [upper](#ab306f10e66f263c9c7974a82a1e5664da0122b4c2c01ee1c698ecc309d2b8eb5a), and [zoneType](#a25be9186eb6009b8b997093f38b77e95).

## [◆](#a0253c8aa0f97cc8d3899375a0a1e6991)isActive()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::MPEZone::isActive | ( |  | ) | const | | inlinenoexcept |

References [numMemberChannels](#ac7b86a4d4cd4cd56e354273b6c62c139).

## [◆](#a312590d37be92410ecbecb693d42c9e9)getMasterChannel()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPEZone::getMasterChannel | ( |  | ) | const | | inlinenoexcept |

References [isLowerZone()](#a6e39e157e5264081dc7d32f6cde2b276), [lowerZoneMasterChannel](#a16c2c6ca03d48a0df02039207f7581d2), and [upperZoneMasterChannel](#a0489fa42cb8a47691e58642381e86bdf).

Referenced by [isUsing()](#a238cdf1f03c4f66a5debd7e47f3116c0).

## [◆](#a8fa9f219e4177e525c53470881115ffa)getFirstMemberChannel()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPEZone::getFirstMemberChannel | ( |  | ) | const | | inlinenoexcept |

References [isLowerZone()](#a6e39e157e5264081dc7d32f6cde2b276), [lowerZoneMasterChannel](#a16c2c6ca03d48a0df02039207f7581d2), and [upperZoneMasterChannel](#a0489fa42cb8a47691e58642381e86bdf).

## [◆](#a5d0370b0cd204c4efaad34b5565fd252)getLastMemberChannel()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::MPEZone::getLastMemberChannel | ( |  | ) | const | | inlinenoexcept |

References [isLowerZone()](#a6e39e157e5264081dc7d32f6cde2b276), [lowerZoneMasterChannel](#a16c2c6ca03d48a0df02039207f7581d2), [numMemberChannels](#ac7b86a4d4cd4cd56e354273b6c62c139), and [upperZoneMasterChannel](#a0489fa42cb8a47691e58642381e86bdf).

Referenced by [isUsingChannelAsMemberChannel()](#a957599ff114210f5dd3f8a43afdb34ac).

## [◆](#a957599ff114210f5dd3f8a43afdb34ac)isUsingChannelAsMemberChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEZone::isUsingChannelAsMemberChannel | ( | int | *channel* | ) | const | | inlinenoexcept |

References [getLastMemberChannel()](#a5d0370b0cd204c4efaad34b5565fd252), [isLowerZone()](#a6e39e157e5264081dc7d32f6cde2b276), [lowerZoneMasterChannel](#a16c2c6ca03d48a0df02039207f7581d2), and [upperZoneMasterChannel](#a0489fa42cb8a47691e58642381e86bdf).

Referenced by [isUsing()](#a238cdf1f03c4f66a5debd7e47f3116c0).

## [◆](#a238cdf1f03c4f66a5debd7e47f3116c0)isUsing()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEZone::isUsing | ( | int | *channel* | ) | const | | inlinenoexcept |

References [getMasterChannel()](#a312590d37be92410ecbecb693d42c9e9), and [isUsingChannelAsMemberChannel()](#a957599ff114210f5dd3f8a43afdb34ac).

## [◆](#a8875e27b496b1b3d13c108a207ef6c4e)tie()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | auto juce::MPEZone::tie | ( | const [MPEZone](#af520a661494cfb476770cbafbccd0152) & | *z* | ) |  | | inlinestatic |

References [masterPitchbendRange](#a01fe8e07414be35692af5d765464e027), [MPEZone()](#af520a661494cfb476770cbafbccd0152), [numMemberChannels](#ac7b86a4d4cd4cd56e354273b6c62c139), [perNotePitchbendRange](#a278920681009795d683691488f98b31b), and [zoneType](#a25be9186eb6009b8b997093f38b77e95).

Referenced by [operator!=()](#a661f6142c7ded0016afc2417fbe90a4a), and [operator==()](#a2229f25130e9220d0522ec8ddc8c00f9).

## [◆](#a2229f25130e9220d0522ec8ddc8c00f9)operator==()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEZone::operator== | ( | const [MPEZone](#af520a661494cfb476770cbafbccd0152) & | *other* | ) | const | | inline |

References [MPEZone()](#af520a661494cfb476770cbafbccd0152), and [tie()](#a8875e27b496b1b3d13c108a207ef6c4e).

## [◆](#a661f6142c7ded0016afc2417fbe90a4a)operator!=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::MPEZone::operator!= | ( | const [MPEZone](#af520a661494cfb476770cbafbccd0152) & | *other* | ) | const | | inline |

References [MPEZone()](#af520a661494cfb476770cbafbccd0152), and [tie()](#a8875e27b496b1b3d13c108a207ef6c4e).

## Member Data Documentation

## [◆](#a16c2c6ca03d48a0df02039207f7581d2)lowerZoneMasterChannel

|  |  |  |
| --- | --- | --- |
| |  | | --- | | int juce::MPEZone::lowerZoneMasterChannel = 1 | | staticconstexpr |

Referenced by [getFirstMemberChannel()](#a8fa9f219e4177e525c53470881115ffa), [getLastMemberChannel()](#a5d0370b0cd204c4efaad34b5565fd252), [getMasterChannel()](#a312590d37be92410ecbecb693d42c9e9), and [isUsingChannelAsMemberChannel()](#a957599ff114210f5dd3f8a43afdb34ac).

## [◆](#a0489fa42cb8a47691e58642381e86bdf)upperZoneMasterChannel

|  |  |  |
| --- | --- | --- |
| |  | | --- | | int juce::MPEZone::upperZoneMasterChannel = 16 | | static |

Referenced by [getFirstMemberChannel()](#a8fa9f219e4177e525c53470881115ffa), [getLastMemberChannel()](#a5d0370b0cd204c4efaad34b5565fd252), [getMasterChannel()](#a312590d37be92410ecbecb693d42c9e9), and [isUsingChannelAsMemberChannel()](#a957599ff114210f5dd3f8a43afdb34ac).

## [◆](#a25be9186eb6009b8b997093f38b77e95)zoneType

|  |
| --- |
| [Type](#ab306f10e66f263c9c7974a82a1e5664d) juce::MPEZone::zoneType = [Type::lower](#ab306f10e66f263c9c7974a82a1e5664da81e073b428b50247daba38531dcf412a) |

Referenced by [isLowerZone()](#a6e39e157e5264081dc7d32f6cde2b276), [isUpperZone()](#a93728401fee4b5f8197224ee21868e11), [MPEZone()](#a755e757ff0330e6a9f93e5f0305facb1), and [tie()](#a8875e27b496b1b3d13c108a207ef6c4e).

## [◆](#ac7b86a4d4cd4cd56e354273b6c62c139)numMemberChannels

|  |
| --- |
| int juce::MPEZone::numMemberChannels = 0 |

Referenced by [getLastMemberChannel()](#a5d0370b0cd204c4efaad34b5565fd252), [isActive()](#a0253c8aa0f97cc8d3899375a0a1e6991), [MPEZone()](#a755e757ff0330e6a9f93e5f0305facb1), and [tie()](#a8875e27b496b1b3d13c108a207ef6c4e).

## [◆](#a278920681009795d683691488f98b31b)perNotePitchbendRange

|  |
| --- |
| int juce::MPEZone::perNotePitchbendRange = 48 |

Referenced by [MPEZone()](#a755e757ff0330e6a9f93e5f0305facb1), and [tie()](#a8875e27b496b1b3d13c108a207ef6c4e).

## [◆](#a01fe8e07414be35692af5d765464e027)masterPitchbendRange

|  |
| --- |
| int juce::MPEZone::masterPitchbendRange = 2 |

Referenced by [MPEZone()](#a755e757ff0330e6a9f93e5f0305facb1), and [tie()](#a8875e27b496b1b3d13c108a207ef6c4e).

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