- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

[Namespaces](#namespaces) |
[Classes](#nested-classes) |
[Typedefs](#typedef-members) |
[Enumerations](#enum-members) |
[Functions](#func-members) |
[Variables](#var-members)

juce Namespace Reference

|  |  |
| --- | --- |
| Namespaces | |
| namespace | [universal\_midi\_packets](namespacejuce_1_1universal__midi__packets.html) |
| namespace | [ValueSmoothingTypes](namespacejuce_1_1ValueSmoothingTypes.html) |
|  | A namespace containing a set of types used for specifying the smoothing behaviour of the [SmoothedValue](classjuce_1_1SmoothedValue.html "A utility class for values that need smoothing to avoid audio glitches.") class. |
| namespace | [ARAHostModel](namespacejuce_1_1ARAHostModel.html) |
| namespace | [TypeHelpers](namespacejuce_1_1TypeHelpers.html) |
|  | This namespace contains a few template classes for helping work out class type variations. |
| namespace | [UnitTestCategories](namespacejuce_1_1UnitTestCategories.html) |
| namespace | [zlibNamespace](namespacejuce_1_1zlibNamespace.html) |
| namespace | [dsp](namespacejuce_1_1dsp.html) |
| namespace | [Colours](namespacejuce_1_1Colours.html) |
|  | Contains a set of predefined named colours (mostly standard HTML colours). |
| namespace | [StandardApplicationCommandIDs](namespacejuce_1_1StandardApplicationCommandIDs.html) |
|  | A set of general-purpose application command IDs. |
| namespace | [AnimatedPositionBehaviours](namespacejuce_1_1AnimatedPositionBehaviours.html) |
|  | Contains classes for different types of physics behaviours - these classes are used as template parameters for the [AnimatedPosition](classjuce_1_1AnimatedPosition.html "Models a 1-dimensional position that can be dragged around by the user, and which will then continue ...") class. |
| namespace | [midi\_ci](namespacejuce_1_1midi__ci.html) |
| namespace | [gl](namespacejuce_1_1gl.html) |

|  |  |
| --- | --- |
| Classes | |
| class | [Analytics](classjuce_1_1Analytics.html) |
|  | A singleton class to manage analytics data. [More...](classjuce_1_1Analytics.html#details) |
| class | [ButtonTracker](classjuce_1_1ButtonTracker.html) |
|  | A class that automatically sends analytics events to the [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") singleton when a button is clicked. [More...](classjuce_1_1ButtonTracker.html#details) |
| struct | [AnalyticsDestination](structjuce_1_1AnalyticsDestination.html) |
|  | An interface for handling analytics events collected by an [Analytics](classjuce_1_1Analytics.html "A singleton class to manage analytics data.") object. [More...](structjuce_1_1AnalyticsDestination.html#details) |
| class | [ThreadedAnalyticsDestination](classjuce_1_1ThreadedAnalyticsDestination.html) |
|  | A base class for dispatching analytics events on a dedicated thread. [More...](classjuce_1_1ThreadedAnalyticsDestination.html#details) |
| class | [Animator](classjuce_1_1Animator.html) |
|  | Wrapper class for managing the lifetime of all the different animator kinds created through the builder classes. [More...](classjuce_1_1Animator.html#details) |
| class | [AnimatorSetBuilder](classjuce_1_1AnimatorSetBuilder.html) |
|  | A builder class that can be used to construct an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") wrapping an AnimatorSet implementation. [More...](classjuce_1_1AnimatorSetBuilder.html#details) |
| class | [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html) |
|  | Helper class to update several animators at once, without owning or otherwise extending the lifetimes of those animators. [More...](classjuce_1_1AnimatorUpdater.html#details) |
| class | [SpringEasingOptions](classjuce_1_1SpringEasingOptions.html) |
|  | A selection of options available for customising a spring style easing function. [More...](classjuce_1_1SpringEasingOptions.html#details) |
| struct | [Easings](structjuce_1_1Easings.html) |
|  | Holds a number of easing functions that you can pass into [ValueAnimatorBuilder::withEasing](classjuce_1_1ValueAnimatorBuilder.html#a12e02f947c0cd4cd9a6126154cf75a00 "Supply a function that transforms the linear progression of time.") to transform the linear progression of animations. [More...](structjuce_1_1Easings.html#details) |
| class | [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html) |
|  | Helper class for using linear interpolation between a begin and an end value. [More...](classjuce_1_1StaticAnimationLimits.html#details) |
| class | [ValueAnimatorBuilder](classjuce_1_1ValueAnimatorBuilder.html) |
|  | A builder class that can be used to construct an [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") wrapping a ValueAnimator implementation. [More...](classjuce_1_1ValueAnimatorBuilder.html#details) |
| class | [VBlankAnimatorUpdater](classjuce_1_1VBlankAnimatorUpdater.html) |
|  | Similar to [AnimatorUpdater](classjuce_1_1AnimatorUpdater.html "Helper class to update several animators at once, without owning or otherwise extending the lifetimes..."), but automatically calls [update()](classjuce_1_1AnimatorUpdater.html#aa9c39c69f7a1c2525b8547dd8f3d70ca "Calls Animator::update() for all registered Animators that are still alive.") whenever the screen refreshes. [More...](classjuce_1_1VBlankAnimatorUpdater.html#details) |
| class | [AudioPlayHead](classjuce_1_1AudioPlayHead.html) |
|  | A subclass of [AudioPlayHead](classjuce_1_1AudioPlayHead.html "A subclass of AudioPlayHead can supply information about the position and status of a moving play hea...") can supply information about the position and status of a moving play head during audio playback. [More...](classjuce_1_1AudioPlayHead.html#details) |
| class | [AudioChannelSet](classjuce_1_1AudioChannelSet.html) |
|  | Represents a set of audio channel types. [More...](classjuce_1_1AudioChannelSet.html#details) |
| class | [AudioData](classjuce_1_1AudioData.html) |
|  | This class a container which holds all the classes pertaining to the [AudioData::Pointer](classjuce_1_1AudioData_1_1Pointer.html "Used as a template parameter for AudioData::Pointer.") audio sample format class. [More...](classjuce_1_1AudioData.html#details) |
| class | [AudioProcessLoadMeasurer](classjuce_1_1AudioProcessLoadMeasurer.html) |
|  | Maintains an ongoing measurement of the proportion of time which is being spent inside an audio callback. [More...](classjuce_1_1AudioProcessLoadMeasurer.html#details) |
| class | [AudioBuffer](classjuce_1_1AudioBuffer.html) |
|  | A multi-channel buffer containing floating point audio samples. [More...](classjuce_1_1AudioBuffer.html#details) |
| struct | [FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html) |
|  | A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD instructions where possible, usually accessed from the [FloatVectorOperations](classjuce_1_1FloatVectorOperations.html "A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD i...") class. [More...](structjuce_1_1FloatVectorOperationsBase.html#details) |
| class | [FloatVectorOperations](classjuce_1_1FloatVectorOperations.html) |
|  | A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD instructions where possible and providing all methods from [FloatVectorOperationsBase](structjuce_1_1FloatVectorOperationsBase.html "A collection of simple vector operations on arrays of floating point numbers, accelerated with SIMD i..."). [More...](classjuce_1_1FloatVectorOperations.html#details) |
| class | [ScopedNoDenormals](classjuce_1_1ScopedNoDenormals.html) |
|  | Helper class providing an RAII-based mechanism for temporarily disabling denormals on your CPU. [More...](classjuce_1_1ScopedNoDenormals.html#details) |
| struct | [MidiMessageMetadata](structjuce_1_1MidiMessageMetadata.html) |
|  | A view of MIDI message data stored in a contiguous buffer. [More...](structjuce_1_1MidiMessageMetadata.html#details) |
| class | [MidiBufferIterator](classjuce_1_1MidiBufferIterator.html) |
|  | An iterator to move over contiguous raw MIDI data, which Allows iterating over a [MidiBuffer](classjuce_1_1MidiBuffer.html "Holds a sequence of time-stamped midi events.") using C++11 range-for syntax. [More...](classjuce_1_1MidiBufferIterator.html#details) |
| class | [MidiBuffer](classjuce_1_1MidiBuffer.html) |
|  | Holds a sequence of time-stamped midi events. [More...](classjuce_1_1MidiBuffer.html#details) |
| class | [BytestreamSysexExtractor](classjuce_1_1BytestreamSysexExtractor.html) |
| class | [MidiDataConcatenator](classjuce_1_1MidiDataConcatenator.html) |
|  | Helper class that takes chunks of incoming midi bytes, packages them into messages, and dispatches them to a midi callback. [More...](classjuce_1_1MidiDataConcatenator.html#details) |
| class | [MidiFile](classjuce_1_1MidiFile.html) |
|  | Reads/writes standard midi format files. [More...](classjuce_1_1MidiFile.html#details) |
| class | [MidiKeyboardState](classjuce_1_1MidiKeyboardState.html) |
|  | Represents a piano keyboard, keeping track of which keys are currently pressed. [More...](classjuce_1_1MidiKeyboardState.html#details) |
| class | [MidiMessage](classjuce_1_1MidiMessage.html) |
|  | Encapsulates a MIDI message. [More...](classjuce_1_1MidiMessage.html#details) |
| class | [MidiMessageSequence](classjuce_1_1MidiMessageSequence.html) |
|  | A sequence of timestamped midi messages. [More...](classjuce_1_1MidiMessageSequence.html#details) |
| struct | [MidiRPNMessage](structjuce_1_1MidiRPNMessage.html) |
|  | Represents a MIDI RPN (registered parameter number) or NRPN (non-registered parameter number) message. [More...](structjuce_1_1MidiRPNMessage.html#details) |
| class | [MidiRPNDetector](classjuce_1_1MidiRPNDetector.html) |
|  | Parses a stream of MIDI data to assemble RPN and NRPN messages from their constituent MIDI CC messages. [More...](classjuce_1_1MidiRPNDetector.html#details) |
| class | [MidiRPNGenerator](classjuce_1_1MidiRPNGenerator.html) |
|  | Generates an appropriate sequence of MIDI CC messages to represent an RPN or NRPN message. [More...](classjuce_1_1MidiRPNGenerator.html#details) |
| class | [MPEInstrument](classjuce_1_1MPEInstrument.html) |
|  | This class represents an instrument handling MPE. [More...](classjuce_1_1MPEInstrument.html#details) |
| class | [MPEMessages](classjuce_1_1MPEMessages.html) |
|  | This helper class contains the necessary helper functions to generate MIDI messages that are exclusive to MPE, such as defining the upper and lower MPE zones and setting per-note and master pitchbend ranges. [More...](classjuce_1_1MPEMessages.html#details) |
| struct | [MPENote](structjuce_1_1MPENote.html) |
|  | This struct represents a playing MPE note. [More...](structjuce_1_1MPENote.html#details) |
| class | [MPESynthesiser](classjuce_1_1MPESynthesiser.html) |
|  | Base class for an MPE-compatible musical device that can play sounds. [More...](classjuce_1_1MPESynthesiser.html#details) |
| struct | [MPESynthesiserBase](structjuce_1_1MPESynthesiserBase.html) |
|  | Derive from this class to create a basic audio generator capable of MPE. [More...](structjuce_1_1MPESynthesiserBase.html#details) |
| class | [MPESynthesiserVoice](classjuce_1_1MPESynthesiserVoice.html) |
|  | Represents an MPE voice that an [MPESynthesiser](classjuce_1_1MPESynthesiser.html "Base class for an MPE-compatible musical device that can play sounds.") can use to play a sound. [More...](classjuce_1_1MPESynthesiserVoice.html#details) |
| class | [MPEChannelAssigner](classjuce_1_1MPEChannelAssigner.html) |
|  | This class handles the assignment of new MIDI notes to member channels of an active MPE zone. [More...](classjuce_1_1MPEChannelAssigner.html#details) |
| class | [MPEChannelRemapper](classjuce_1_1MPEChannelRemapper.html) |
|  | This class handles the logic for remapping MIDI note messages from multiple MPE sources onto a specified MPE zone. [More...](classjuce_1_1MPEChannelRemapper.html#details) |
| class | [MPEValue](classjuce_1_1MPEValue.html) |
|  | This class represents a single value for any of the MPE dimensions of control. [More...](classjuce_1_1MPEValue.html#details) |
| struct | [MPEZone](structjuce_1_1MPEZone.html) |
|  | This struct represents an MPE zone. [More...](structjuce_1_1MPEZone.html#details) |
| class | [MPEZoneLayout](classjuce_1_1MPEZoneLayout.html) |
|  | This class represents the current MPE zone layout of a device capable of handling MPE. [More...](classjuce_1_1MPEZoneLayout.html#details) |
| struct | [AudioSourceChannelInfo](structjuce_1_1AudioSourceChannelInfo.html) |
|  | Used by [AudioSource::getNextAudioBlock()](classjuce_1_1AudioSource.html#afa18b8ebcf39f268b075c7833bb6b79d "Called repeatedly to fetch subsequent blocks of audio data."). [More...](structjuce_1_1AudioSourceChannelInfo.html#details) |
| class | [AudioSource](classjuce_1_1AudioSource.html) |
|  | Base class for objects that can produce a continuous stream of audio. [More...](classjuce_1_1AudioSource.html#details) |
| class | [BufferingAudioSource](classjuce_1_1BufferingAudioSource.html) |
|  | An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") which takes another source as input, and buffers it using a thread. [More...](classjuce_1_1BufferingAudioSource.html#details) |
| class | [ChannelRemappingAudioSource](classjuce_1_1ChannelRemappingAudioSource.html) |
|  | An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that takes the audio from another source, and re-maps its input and output channels to a different arrangement. [More...](classjuce_1_1ChannelRemappingAudioSource.html#details) |
| class | [IIRFilterAudioSource](classjuce_1_1IIRFilterAudioSource.html) |
|  | An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that performs an IIR filter on another source. [More...](classjuce_1_1IIRFilterAudioSource.html#details) |
| class | [MemoryAudioSource](classjuce_1_1MemoryAudioSource.html) |
|  | An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") which takes some float audio data as an input. [More...](classjuce_1_1MemoryAudioSource.html#details) |
| class | [MixerAudioSource](classjuce_1_1MixerAudioSource.html) |
|  | An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that mixes together the output of a set of other AudioSources. [More...](classjuce_1_1MixerAudioSource.html#details) |
| class | [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html) |
|  | A type of [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") which can be repositioned. [More...](classjuce_1_1PositionableAudioSource.html#details) |
| class | [ResamplingAudioSource](classjuce_1_1ResamplingAudioSource.html) |
|  | A type of [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that takes an input source and changes its sample rate. [More...](classjuce_1_1ResamplingAudioSource.html#details) |
| class | [ReverbAudioSource](classjuce_1_1ReverbAudioSource.html) |
|  | An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that uses the [Reverb](classjuce_1_1Reverb.html "Performs a simple reverb effect on a stream of audio data.") class to apply a reverb to another [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio."). [More...](classjuce_1_1ReverbAudioSource.html#details) |
| class | [ToneGeneratorAudioSource](classjuce_1_1ToneGeneratorAudioSource.html) |
|  | A simple [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that generates a sine wave. [More...](classjuce_1_1ToneGeneratorAudioSource.html#details) |
| class | [SynthesiserSound](classjuce_1_1SynthesiserSound.html) |
|  | Describes one of the sounds that a [Synthesiser](classjuce_1_1Synthesiser.html "Base class for a musical device that can play sounds.") can play. [More...](classjuce_1_1SynthesiserSound.html#details) |
| class | [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html) |
|  | Represents a voice that a [Synthesiser](classjuce_1_1Synthesiser.html "Base class for a musical device that can play sounds.") can use to play a [SynthesiserSound](classjuce_1_1SynthesiserSound.html "Describes one of the sounds that a Synthesiser can play."). [More...](classjuce_1_1SynthesiserVoice.html#details) |
| class | [Synthesiser](classjuce_1_1Synthesiser.html) |
|  | Base class for a musical device that can play sounds. [More...](classjuce_1_1Synthesiser.html#details) |
| class | [ADSR](classjuce_1_1ADSR.html) |
|  | A very simple [ADSR](classjuce_1_1ADSR.html "A very simple ADSR envelope class.") envelope class. [More...](classjuce_1_1ADSR.html#details) |
| class | [WorkgroupToken](classjuce_1_1WorkgroupToken.html) |
|  | Created by [AudioWorkgroup](classjuce_1_1AudioWorkgroup.html "A handle to an audio workgroup, which is a collection of realtime threads working together to produce...") to join the calling thread to a workgroup. [More...](classjuce_1_1WorkgroupToken.html#details) |
| class | [AudioWorkgroup](classjuce_1_1AudioWorkgroup.html) |
|  | A handle to an audio workgroup, which is a collection of realtime threads working together to produce audio by a common deadline. [More...](classjuce_1_1AudioWorkgroup.html#details) |
| class | [Decibels](classjuce_1_1Decibels.html) |
|  | This class contains some helpful static methods for dealing with decibel values. [More...](classjuce_1_1Decibels.html#details) |
| class | [GenericInterpolator](classjuce_1_1GenericInterpolator.html) |
|  | An interpolator base class for resampling streams of floats. [More...](classjuce_1_1GenericInterpolator.html#details) |
| class | [IIRCoefficients](classjuce_1_1IIRCoefficients.html) |
|  | A set of coefficients for use in an [IIRFilter](classjuce_1_1IIRFilter.html "An IIR filter that can perform low, high, or band-pass filtering on an audio signal,...") object. [More...](classjuce_1_1IIRCoefficients.html#details) |
| class | [IIRFilterBase](classjuce_1_1IIRFilterBase.html) |
|  | An IIR filter that can perform low, high, or band-pass filtering on an audio signal. [More...](classjuce_1_1IIRFilterBase.html#details) |
| class | [IIRFilter](classjuce_1_1IIRFilter.html) |
|  | An IIR filter that can perform low, high, or band-pass filtering on an audio signal, and which attempts to implement basic thread-safety. [More...](classjuce_1_1IIRFilter.html#details) |
| class | [SingleThreadedIIRFilter](classjuce_1_1SingleThreadedIIRFilter.html) |
|  | An IIR filter that can perform low, high, or band-pass filtering on an audio signal, with no thread-safety guarantees. [More...](classjuce_1_1SingleThreadedIIRFilter.html#details) |
| class | [Interpolators](classjuce_1_1Interpolators.html) |
|  | A collection of different interpolators for resampling streams of floats. [More...](classjuce_1_1Interpolators.html#details) |
| class | [Reverb](classjuce_1_1Reverb.html) |
|  | Performs a simple reverb effect on a stream of audio data. [More...](classjuce_1_1Reverb.html#details) |
| class | [SmoothedValueBase](classjuce_1_1SmoothedValueBase.html) |
|  | A base class for the smoothed value classes. [More...](classjuce_1_1SmoothedValueBase.html#details) |
| class | [SmoothedValue](classjuce_1_1SmoothedValue.html) |
|  | A utility class for values that need smoothing to avoid audio glitches. [More...](classjuce_1_1SmoothedValue.html#details) |
| class | [AudioDeviceManager](classjuce_1_1AudioDeviceManager.html) |
|  | Manages the state of some audio and midi i/o devices. [More...](classjuce_1_1AudioDeviceManager.html#details) |
| struct | [AudioIODeviceCallbackContext](structjuce_1_1AudioIODeviceCallbackContext.html) |
|  | Additional information that may be passed to the [AudioIODeviceCallback](classjuce_1_1AudioIODeviceCallback.html "One of these is passed to an AudioIODevice object to stream the audio data in and out."). [More...](structjuce_1_1AudioIODeviceCallbackContext.html#details) |
| class | [AudioIODeviceCallback](classjuce_1_1AudioIODeviceCallback.html) |
|  | One of these is passed to an [AudioIODevice](classjuce_1_1AudioIODevice.html "Base class for an audio device with synchronised input and output channels.") object to stream the audio data in and out. [More...](classjuce_1_1AudioIODeviceCallback.html#details) |
| class | [AudioIODevice](classjuce_1_1AudioIODevice.html) |
|  | Base class for an audio device with synchronised input and output channels. [More...](classjuce_1_1AudioIODevice.html#details) |
| class | [AudioIODeviceType](classjuce_1_1AudioIODeviceType.html) |
|  | Represents a type of audio driver, such as DirectSound, ASIO, CoreAudio, etc. [More...](classjuce_1_1AudioIODeviceType.html#details) |
| class | [SystemAudioVolume](classjuce_1_1SystemAudioVolume.html) |
|  | Contains functions to control the system's master volume. [More...](classjuce_1_1SystemAudioVolume.html#details) |
| class | [MidiDeviceListConnection](classjuce_1_1MidiDeviceListConnection.html) |
|  | To find out when the available MIDI devices change, call [MidiDeviceListConnection::make()](classjuce_1_1MidiDeviceListConnection.html#a2575b4821abb4ff593564c39fa0c19c0 "Registers a function to be called whenever the midi device list changes."), passing a lambda that will be called on each configuration change. [More...](classjuce_1_1MidiDeviceListConnection.html#details) |
| struct | [MidiDeviceInfo](structjuce_1_1MidiDeviceInfo.html) |
|  | This struct contains information about a MIDI 1.0 input or output port. [More...](structjuce_1_1MidiDeviceInfo.html#details) |
| class | [MidiInput](classjuce_1_1MidiInput.html) |
|  | Represents a midi input device using the old bytestream format. [More...](classjuce_1_1MidiInput.html#details) |
| class | [MidiInputCallback](classjuce_1_1MidiInputCallback.html) |
|  | Receives incoming messages from a physical MIDI input device. [More...](classjuce_1_1MidiInputCallback.html#details) |
| class | [MidiOutput](classjuce_1_1MidiOutput.html) |
|  | Represents a midi output device using the old bytestream format. [More...](classjuce_1_1MidiOutput.html#details) |
| class | [MidiMessageCollector](classjuce_1_1MidiMessageCollector.html) |
|  | Collects incoming realtime MIDI messages and turns them into blocks suitable for processing by a block-based audio callback. [More...](classjuce_1_1MidiMessageCollector.html#details) |
| class | [ScheduledEventThread](classjuce_1_1ScheduledEventThread.html) |
| class | [WaitFreeListeners](classjuce_1_1WaitFreeListeners.html) |
| class | [AudioSourcePlayer](classjuce_1_1AudioSourcePlayer.html) |
|  | Wrapper class to continuously stream audio from an audio source to an [AudioIODevice](classjuce_1_1AudioIODevice.html "Base class for an audio device with synchronised input and output channels."). [More...](classjuce_1_1AudioSourcePlayer.html#details) |
| class | [AudioTransportSource](classjuce_1_1AudioTransportSource.html) |
|  | An [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that takes a [PositionableAudioSource](classjuce_1_1PositionableAudioSource.html "A type of AudioSource which can be repositioned.") and allows it to be played, stopped, started, etc. [More...](classjuce_1_1AudioTransportSource.html#details) |
| class | [AiffAudioFormat](classjuce_1_1AiffAudioFormat.html) |
|  | Reads and Writes AIFF format audio files. [More...](classjuce_1_1AiffAudioFormat.html#details) |
| class | [CoreAudioFormat](classjuce_1_1CoreAudioFormat.html) |
|  | OSX and iOS only - This uses the AudioToolbox framework to read any audio format that the system has a codec for. [More...](classjuce_1_1CoreAudioFormat.html#details) |
| class | [FlacAudioFormat](classjuce_1_1FlacAudioFormat.html) |
|  | Reads and writes the lossless-compression FLAC audio format. [More...](classjuce_1_1FlacAudioFormat.html#details) |
| class | [LAMEEncoderAudioFormat](classjuce_1_1LAMEEncoderAudioFormat.html) |
|  | An [AudioFormat](classjuce_1_1AudioFormat.html "Subclasses of AudioFormat are used to read and write different audio file formats.") class which can use an installed version of the LAME mp3 encoder to encode a file. [More...](classjuce_1_1LAMEEncoderAudioFormat.html#details) |
| class | [MP3AudioFormat](classjuce_1_1MP3AudioFormat.html) |
|  | Software-based MP3 decoding format (doesn't currently provide an encoder). [More...](classjuce_1_1MP3AudioFormat.html#details) |
| class | [OggVorbisAudioFormat](classjuce_1_1OggVorbisAudioFormat.html) |
|  | Reads and writes the Ogg-Vorbis audio format. [More...](classjuce_1_1OggVorbisAudioFormat.html#details) |
| class | [WavAudioFormat](classjuce_1_1WavAudioFormat.html) |
|  | Reads and Writes WAV format audio files. [More...](classjuce_1_1WavAudioFormat.html#details) |
| class | [WindowsMediaAudioFormat](classjuce_1_1WindowsMediaAudioFormat.html) |
|  | Audio format which uses the Windows Media codecs (Windows only). [More...](classjuce_1_1WindowsMediaAudioFormat.html#details) |
| class | [ARAAudioSourceReader](classjuce_1_1ARAAudioSourceReader.html) |
|  | Subclass of [AudioFormatReader](classjuce_1_1AudioFormatReader.html "Reads samples from an audio file stream.") that reads samples from a single [ARA](namespaceARA.html) audio source. [More...](classjuce_1_1ARAAudioSourceReader.html#details) |
| class | [ARAPlaybackRegionReader](classjuce_1_1ARAPlaybackRegionReader.html) |
|  | Subclass of [AudioFormatReader](classjuce_1_1AudioFormatReader.html "Reads samples from an audio file stream.") that reads samples from a group of playback regions. [More...](classjuce_1_1ARAPlaybackRegionReader.html#details) |
| class | [AudioFormat](classjuce_1_1AudioFormat.html) |
|  | Subclasses of [AudioFormat](classjuce_1_1AudioFormat.html "Subclasses of AudioFormat are used to read and write different audio file formats.") are used to read and write different audio file formats. [More...](classjuce_1_1AudioFormat.html#details) |
| class | [AudioFormatManager](classjuce_1_1AudioFormatManager.html) |
|  | A class for keeping a list of available audio formats, and for deciding which one to use to open a given file. [More...](classjuce_1_1AudioFormatManager.html#details) |
| class | [AudioFormatReader](classjuce_1_1AudioFormatReader.html) |
|  | Reads samples from an audio file stream. [More...](classjuce_1_1AudioFormatReader.html#details) |
| class | [AudioFormatReaderSource](classjuce_1_1AudioFormatReaderSource.html) |
|  | A type of [AudioSource](classjuce_1_1AudioSource.html "Base class for objects that can produce a continuous stream of audio.") that will read from an [AudioFormatReader](classjuce_1_1AudioFormatReader.html "Reads samples from an audio file stream."). [More...](classjuce_1_1AudioFormatReaderSource.html#details) |
| class | [AudioFormatWriter](classjuce_1_1AudioFormatWriter.html) |
|  | Writes samples to an audio file stream. [More...](classjuce_1_1AudioFormatWriter.html#details) |
| class | [AudioFormatWriterOptions](classjuce_1_1AudioFormatWriterOptions.html) |
|  | Options that affect the output data format produced by an [AudioFormatWriter](classjuce_1_1AudioFormatWriter.html "Writes samples to an audio file stream."). [More...](classjuce_1_1AudioFormatWriterOptions.html#details) |
| class | [AudioSubsectionReader](classjuce_1_1AudioSubsectionReader.html) |
|  | This class is used to wrap an [AudioFormatReader](classjuce_1_1AudioFormatReader.html "Reads samples from an audio file stream.") and only read from a subsection of the file. [More...](classjuce_1_1AudioSubsectionReader.html#details) |
| class | [BufferingAudioReader](classjuce_1_1BufferingAudioReader.html) |
|  | An [AudioFormatReader](classjuce_1_1AudioFormatReader.html "Reads samples from an audio file stream.") that uses a background thread to pre-read data from another reader. [More...](classjuce_1_1BufferingAudioReader.html#details) |
| class | [MemoryMappedAudioFormatReader](classjuce_1_1MemoryMappedAudioFormatReader.html) |
|  | A specialised type of [AudioFormatReader](classjuce_1_1AudioFormatReader.html "Reads samples from an audio file stream.") that uses a [MemoryMappedFile](classjuce_1_1MemoryMappedFile.html "Maps a file into virtual memory for easy reading and/or writing.") to read directly from an audio file. [More...](classjuce_1_1MemoryMappedAudioFormatReader.html#details) |
| class | [SamplerSound](classjuce_1_1SamplerSound.html) |
|  | A subclass of [SynthesiserSound](classjuce_1_1SynthesiserSound.html "Describes one of the sounds that a Synthesiser can play.") that represents a sampled audio clip. [More...](classjuce_1_1SamplerSound.html#details) |
| class | [SamplerVoice](classjuce_1_1SamplerVoice.html) |
|  | A subclass of [SynthesiserVoice](classjuce_1_1SynthesiserVoice.html "Represents a voice that a Synthesiser can use to play a SynthesiserSound.") that can play a [SamplerSound](classjuce_1_1SamplerSound.html "A subclass of SynthesiserSound that represents a sampled audio clip."). [More...](classjuce_1_1SamplerVoice.html#details) |
| class | [StandalonePluginHolder](classjuce_1_1StandalonePluginHolder.html) |
|  | An object that creates and plays a standalone instance of an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins."). [More...](classjuce_1_1StandalonePluginHolder.html#details) |
| class | [StandaloneFilterWindow](classjuce_1_1StandaloneFilterWindow.html) |
|  | A class that can be used to run a simple standalone application containing your filter. [More...](classjuce_1_1StandaloneFilterWindow.html#details) |
| class | [AudioUnitPluginFormat](classjuce_1_1AudioUnitPluginFormat.html) |
|  | Implements a plugin format manager for AudioUnits. [More...](classjuce_1_1AudioUnitPluginFormat.html#details) |
| class | [LADSPAPluginFormat](classjuce_1_1LADSPAPluginFormat.html) |
|  | Provided for backwards compatibility; LADSPA plugins are always headless. [More...](classjuce_1_1LADSPAPluginFormat.html#details) |
| class | [LV2PluginFormat](classjuce_1_1LV2PluginFormat.html) |
|  | Implements a plugin format for LV2 plugins. [More...](classjuce_1_1LV2PluginFormat.html#details) |
| class | [VSTPluginFormat](classjuce_1_1VSTPluginFormat.html) |
|  | Implements a plugin format manager for VSTs. [More...](classjuce_1_1VSTPluginFormat.html#details) |
| class | [AudioProcessorEditor](classjuce_1_1AudioProcessorEditor.html) |
|  | Base class for the component that acts as the GUI for an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins."). [More...](classjuce_1_1AudioProcessorEditor.html#details) |
| struct | [HostProvidedContextMenu](structjuce_1_1HostProvidedContextMenu.html) |
|  | This wraps a context menu for a specific parameter, as provided by the host. [More...](structjuce_1_1HostProvidedContextMenu.html#details) |
| struct | [AudioProcessorEditorHostContext](structjuce_1_1AudioProcessorEditorHostContext.html) |
|  | Calling [AudioProcessorEditor::getHostContext()](classjuce_1_1AudioProcessorEditor.html#abcf658ea79ccf44ce988f5510b69472e "Gets a context object, if one is available.") may return a pointer to an instance of this class. [More...](structjuce_1_1AudioProcessorEditorHostContext.html#details) |
| class | [GenericAudioProcessorEditor](classjuce_1_1GenericAudioProcessorEditor.html) |
|  | A type of UI component that displays the parameters of an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins.") as a simple list of sliders, combo boxes and switches. [More...](classjuce_1_1GenericAudioProcessorEditor.html#details) |
| class | [KnownPluginList](classjuce_1_1KnownPluginList.html) |
|  | Manages a list of plugin types. [More...](classjuce_1_1KnownPluginList.html#details) |
| class | [PluginDirectoryScanner](classjuce_1_1PluginDirectoryScanner.html) |
|  | Scans a directory for plugins, and adds them to a [KnownPluginList](classjuce_1_1KnownPluginList.html "Manages a list of plugin types."). [More...](classjuce_1_1PluginDirectoryScanner.html#details) |
| class | [PluginListComponent](classjuce_1_1PluginListComponent.html) |
|  | A component displaying a list of plugins, with options to scan for them, add, remove and sort them. [More...](classjuce_1_1PluginListComponent.html#details) |
| class | [AudioProcessorValueTreeStateParameterAttributes](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html) |
|  | Advanced properties of an [AudioProcessorValueTreeState::Parameter](classjuce_1_1AudioProcessorValueTreeState_1_1Parameter.html "A parameter class that maintains backwards compatibility with deprecated AudioProcessorValueTreeState..."). [More...](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#details) |
| class | [AudioProcessorValueTreeState](classjuce_1_1AudioProcessorValueTreeState.html) |
|  | This class contains a [ValueTree](classjuce_1_1ValueTree.html "A powerful tree structure that can be used to hold free-form data, and which can handle its own undo ...") that is used to manage an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins.")'s entire state. [More...](classjuce_1_1AudioProcessorValueTreeState.html#details) |
| struct | [NSViewComponentWithParent](structjuce_1_1NSViewComponentWithParent.html) |
| class | [ParameterAttachment](classjuce_1_1ParameterAttachment.html) |
|  | Used to implement 'attachments' or 'controllers' that link a plug-in parameter to a UI element. [More...](classjuce_1_1ParameterAttachment.html#details) |
| class | [SliderParameterAttachment](classjuce_1_1SliderParameterAttachment.html) |
|  | An object of this class maintains a connection between a [Slider](classjuce_1_1Slider.html "A slider control for changing a value.") and a plug-in parameter. [More...](classjuce_1_1SliderParameterAttachment.html#details) |
| class | [ComboBoxParameterAttachment](classjuce_1_1ComboBoxParameterAttachment.html) |
|  | An object of this class maintains a connection between a [ComboBox](classjuce_1_1ComboBox.html "A component that lets the user choose from a drop-down list of choices.") and a plug-in parameter. [More...](classjuce_1_1ComboBoxParameterAttachment.html#details) |
| class | [ButtonParameterAttachment](classjuce_1_1ButtonParameterAttachment.html) |
|  | An object of this class maintains a connection between a [Button](classjuce_1_1Button.html "A base class for buttons.") and a plug-in parameter. [More...](classjuce_1_1ButtonParameterAttachment.html#details) |
| class | [WebSliderParameterAttachment](classjuce_1_1WebSliderParameterAttachment.html) |
|  | An object of this class maintains a connection between a [WebSliderRelay](classjuce_1_1WebSliderRelay.html "Helper class that relays audio parameter information to an object inside a WebBrowserComponent.") and a plug-in parameter. [More...](classjuce_1_1WebSliderParameterAttachment.html#details) |
| class | [WebToggleButtonParameterAttachment](classjuce_1_1WebToggleButtonParameterAttachment.html) |
|  | An object of this class maintains a connection between a [WebToggleButtonRelay](classjuce_1_1WebToggleButtonRelay.html "Helper class that relays audio parameter information to an object inside a WebBrowserComponent.") and a plug-in parameter. [More...](classjuce_1_1WebToggleButtonParameterAttachment.html#details) |
| class | [WebComboBoxParameterAttachment](classjuce_1_1WebComboBoxParameterAttachment.html) |
|  | An object of this class maintains a connection between a [WebComboBoxRelay](classjuce_1_1WebComboBoxRelay.html "Helper class that relays audio parameter information to an object inside a WebBrowserComponent.") and a plug-in parameter. [More...](classjuce_1_1WebComboBoxParameterAttachment.html#details) |
| class | [PluginHostType](classjuce_1_1PluginHostType.html) |
|  | A useful utility class to determine the host or DAW in which your plugin is loaded. [More...](classjuce_1_1PluginHostType.html#details) |
| class | [AudioPluginFormat](classjuce_1_1AudioPluginFormat.html) |
|  | The base class for a type of plugin format, such as VST, [AudioUnit](juce__ExtensionsVisitor_8h.html#a55e0e3a99e12b3f8e10f9125dc891709), LADSPA, etc. [More...](classjuce_1_1AudioPluginFormat.html#details) |
| class | [AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html) |
|  | This maintains a list of known AudioPluginFormats. [More...](classjuce_1_1AudioPluginFormatManager.html#details) |
| class | [ARAFactoryWrapper](classjuce_1_1ARAFactoryWrapper.html) |
|  | Encapsulates an ARAFactory pointer and makes sure that it remains in a valid state for the lifetime of the [ARAFactoryWrapper](classjuce_1_1ARAFactoryWrapper.html "Encapsulates an ARAFactory pointer and makes sure that it remains in a valid state for the lifetime o...") object. [More...](classjuce_1_1ARAFactoryWrapper.html#details) |
| struct | [ARAFactoryResult](structjuce_1_1ARAFactoryResult.html) |
|  | Represents the result of [AudioPluginFormatManager::createARAFactoryAsync()](classjuce_1_1AudioPluginFormatManager.html#a9ac907f6ee5aef16a6e288cda1676c1e "Tries to create an ARAFactoryWrapper for this description."). [More...](structjuce_1_1ARAFactoryResult.html#details) |
| class | [ARAEditGuard](classjuce_1_1ARAEditGuard.html) |
|  | Reference counting helper class to ensure that the DocumentController is in editable state. [More...](classjuce_1_1ARAEditGuard.html#details) |
| class | [ARAHostDocumentController](classjuce_1_1ARAHostDocumentController.html) |
|  | Wrapper class for ARA::Host::DocumentController. [More...](classjuce_1_1ARAHostDocumentController.html#details) |
| class | [AudioUnitPluginFormatHeadless](classjuce_1_1AudioUnitPluginFormatHeadless.html) |
|  | Implements a plugin format manager for AudioUnits. [More...](classjuce_1_1AudioUnitPluginFormatHeadless.html#details) |
| class | [LADSPAPluginFormatHeadless](classjuce_1_1LADSPAPluginFormatHeadless.html) |
|  | Implements a plugin format manager for LADSPA plugins. [More...](classjuce_1_1LADSPAPluginFormatHeadless.html#details) |
| class | [LegacyAudioParameter](classjuce_1_1LegacyAudioParameter.html) |
| class | [LegacyAudioParametersWrapper](classjuce_1_1LegacyAudioParametersWrapper.html) |
| class | [LV2PluginFormatHeadless](classjuce_1_1LV2PluginFormatHeadless.html) |
|  | Implements a plugin format for LV2 plugins. [More...](classjuce_1_1LV2PluginFormatHeadless.html#details) |
| class | [VST3PluginFormatHeadless](classjuce_1_1VST3PluginFormatHeadless.html) |
|  | Implements a plugin format for VST3s. [More...](classjuce_1_1VST3PluginFormatHeadless.html#details) |
| struct | [SpeakerMappings](structjuce_1_1SpeakerMappings.html) |
|  | Structure for VST speaker mappings. [More...](structjuce_1_1SpeakerMappings.html#details) |
| class | [VSTMidiEventList](classjuce_1_1VSTMidiEventList.html) |
|  | Holds a set of VSTMidiEvent objects and makes it easy to add events to the list. [More...](classjuce_1_1VSTMidiEventList.html#details) |
| class | [VSTPluginFormatHeadless](classjuce_1_1VSTPluginFormatHeadless.html) |
|  | Implements a plugin format manager for VSTs. [More...](classjuce_1_1VSTPluginFormatHeadless.html#details) |
| class | [AudioPluginInstance](classjuce_1_1AudioPluginInstance.html) |
|  | Base class for an active instance of a plugin. [More...](classjuce_1_1AudioPluginInstance.html#details) |
| class | [AudioProcessor](classjuce_1_1AudioProcessor.html) |
|  | Base class for audio processing classes or plugins. [More...](classjuce_1_1AudioProcessor.html#details) |
| class | [AudioProcessorGraph](classjuce_1_1AudioProcessorGraph.html) |
|  | A type of [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins.") which plays back a graph of other AudioProcessors. [More...](classjuce_1_1AudioProcessorGraph.html#details) |
| class | [AudioProcessorListener](classjuce_1_1AudioProcessorListener.html) |
|  | Base class for listeners that want to know about changes to an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins."). [More...](classjuce_1_1AudioProcessorListener.html#details) |
| class | [AudioProcessorParameter](classjuce_1_1AudioProcessorParameter.html) |
|  | An abstract base class for parameter objects that can be added to an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins."). [More...](classjuce_1_1AudioProcessorParameter.html#details) |
| class | [AudioProcessorParameterGroup](classjuce_1_1AudioProcessorParameterGroup.html) |
|  | A class encapsulating a group of AudioProcessorParameters and nested AudioProcessorParameterGroups. [More...](classjuce_1_1AudioProcessorParameterGroup.html#details) |
| struct | [HostedAudioProcessorParameter](structjuce_1_1HostedAudioProcessorParameter.html) |
|  | A parameter with functions that are useful for plugin hosts. [More...](structjuce_1_1HostedAudioProcessorParameter.html#details) |
| class | [PluginDescription](classjuce_1_1PluginDescription.html) |
|  | A small class to represent some facts about a particular type of plug-in. [More...](classjuce_1_1PluginDescription.html#details) |
| class | [ARADocumentControllerSpecialisation](classjuce_1_1ARADocumentControllerSpecialisation.html) |
|  | This class contains the customisation points for the JUCE provided [ARA](namespaceARA.html) document controller implementation. [More...](classjuce_1_1ARADocumentControllerSpecialisation.html#details) |
| class | [ARAInputStream](classjuce_1_1ARAInputStream.html) |
|  | Used to read persisted [ARA](namespaceARA.html) archives - see doRestoreObjectsFromStream() for details. [More...](classjuce_1_1ARAInputStream.html#details) |
| class | [ARAOutputStream](classjuce_1_1ARAOutputStream.html) |
|  | Used to write persistent [ARA](namespaceARA.html) archives - see doStoreObjectsToStream() for details. [More...](classjuce_1_1ARAOutputStream.html#details) |
| class | [ARADocumentController](classjuce_1_1ARADocumentController.html) |
| class | [ARAListenableModelClass](classjuce_1_1ARAListenableModelClass.html) |
|  | Base class used by the JUCE [ARA](namespaceARA.html) model objects to provide listenable interfaces. [More...](classjuce_1_1ARAListenableModelClass.html#details) |
| class | [ARAObjectVisitor](classjuce_1_1ARAObjectVisitor.html) |
|  | Create a derived implementation of this class and pass it to [ARAObject::visit()](classjuce_1_1ARAObject.html#abd8963ddb12b0089ede07735c40719ea "Allows the retrieval of the concrete type of a model object.") to retrieve the concrete type of a model object. [More...](classjuce_1_1ARAObjectVisitor.html#details) |
| class | [ARAObject](classjuce_1_1ARAObject.html) |
|  | Common base class for all JUCE [ARA](namespaceARA.html) model objects to aid with the discovery and traversal of the entire [ARA](namespaceARA.html) model graph. [More...](classjuce_1_1ARAObject.html#details) |
| class | [ARADocumentListener](classjuce_1_1ARADocumentListener.html) |
|  | A base class for listeners that want to know about changes to an [ARADocument](classjuce_1_1ARADocument.html "Base class representing an ARA document.") object. [More...](classjuce_1_1ARADocumentListener.html#details) |
| class | [ARADocument](classjuce_1_1ARADocument.html) |
|  | Base class representing an [ARA](namespaceARA.html) document. [More...](classjuce_1_1ARADocument.html#details) |
| class | [ARAMusicalContextListener](classjuce_1_1ARAMusicalContextListener.html) |
|  | A base class for listeners that want to know about changes to an [ARAMusicalContext](classjuce_1_1ARAMusicalContext.html "Base class representing an ARA musical context.") object. [More...](classjuce_1_1ARAMusicalContextListener.html#details) |
| class | [ARAMusicalContext](classjuce_1_1ARAMusicalContext.html) |
|  | Base class representing an [ARA](namespaceARA.html) musical context. [More...](classjuce_1_1ARAMusicalContext.html#details) |
| class | [ARAPlaybackRegionListener](classjuce_1_1ARAPlaybackRegionListener.html) |
|  | A base class for listeners that want to know about changes to an [ARAPlaybackRegion](classjuce_1_1ARAPlaybackRegion.html "Base class representing an ARA playback region.") object. [More...](classjuce_1_1ARAPlaybackRegionListener.html#details) |
| class | [ARAPlaybackRegion](classjuce_1_1ARAPlaybackRegion.html) |
|  | Base class representing an [ARA](namespaceARA.html) playback region. [More...](classjuce_1_1ARAPlaybackRegion.html#details) |
| class | [ARARegionSequenceListener](classjuce_1_1ARARegionSequenceListener.html) |
|  | A base class for listeners that want to know about changes to an [ARARegionSequence](classjuce_1_1ARARegionSequence.html "Base class representing an ARA region sequence.") object. [More...](classjuce_1_1ARARegionSequenceListener.html#details) |
| class | [ARARegionSequence](classjuce_1_1ARARegionSequence.html) |
|  | Base class representing an [ARA](namespaceARA.html) region sequence. [More...](classjuce_1_1ARARegionSequence.html#details) |
| class | [ARAAudioSourceListener](classjuce_1_1ARAAudioSourceListener.html) |
|  | A base class for listeners that want to know about changes to an [ARAAudioSource](classjuce_1_1ARAAudioSource.html "Base class representing an ARA audio source.") object. [More...](classjuce_1_1ARAAudioSourceListener.html#details) |
| class | [ARAAudioSource](classjuce_1_1ARAAudioSource.html) |
|  | Base class representing an [ARA](namespaceARA.html) audio source. [More...](classjuce_1_1ARAAudioSource.html#details) |
| class | [ARAAudioModificationListener](classjuce_1_1ARAAudioModificationListener.html) |
|  | A base class for listeners that want to know about changes to an [ARAAudioModification](classjuce_1_1ARAAudioModification.html "Base class representing an ARA audio modification.") object. [More...](classjuce_1_1ARAAudioModificationListener.html#details) |
| class | [ARAAudioModification](classjuce_1_1ARAAudioModification.html) |
|  | Base class representing an [ARA](namespaceARA.html) audio modification. [More...](classjuce_1_1ARAAudioModification.html#details) |
| class | [ARARenderer](classjuce_1_1ARARenderer.html) |
|  | Base class for a renderer fulfilling either the [ARAPlaybackRenderer](classjuce_1_1ARAPlaybackRenderer.html "Base class for a renderer fulfilling the ARAPlaybackRenderer role as described in the ARA SDK.") or the [ARAEditorRenderer](classjuce_1_1ARAEditorRenderer.html "Base class for a renderer fulfilling the ARAEditorRenderer role as described in the ARA SDK.") role. [More...](classjuce_1_1ARARenderer.html#details) |
| class | [ARAPlaybackRenderer](classjuce_1_1ARAPlaybackRenderer.html) |
|  | Base class for a renderer fulfilling the [ARAPlaybackRenderer](classjuce_1_1ARAPlaybackRenderer.html "Base class for a renderer fulfilling the ARAPlaybackRenderer role as described in the ARA SDK.") role as described in the [ARA](namespaceARA.html) SDK. [More...](classjuce_1_1ARAPlaybackRenderer.html#details) |
| class | [ARAEditorRenderer](classjuce_1_1ARAEditorRenderer.html) |
|  | Base class for a renderer fulfilling the [ARAEditorRenderer](classjuce_1_1ARAEditorRenderer.html "Base class for a renderer fulfilling the ARAEditorRenderer role as described in the ARA SDK.") role as described in the [ARA](namespaceARA.html) SDK. [More...](classjuce_1_1ARAEditorRenderer.html#details) |
| class | [ARAEditorView](classjuce_1_1ARAEditorView.html) |
|  | Base class for fulfilling the [ARAEditorView](classjuce_1_1ARAEditorView.html "Base class for fulfilling the ARAEditorView role as described in the ARA SDK.") role as described in the [ARA](namespaceARA.html) SDK. [More...](classjuce_1_1ARAEditorView.html#details) |
| class | [AudioProcessorARAExtension](classjuce_1_1AudioProcessorARAExtension.html) |
|  | Extension class meant to be subclassed by the plugin's implementation of. [More...](classjuce_1_1AudioProcessorARAExtension.html#details) |
| class | [AudioProcessorEditorARAExtension](classjuce_1_1AudioProcessorEditorARAExtension.html) |
|  | Extension class meant to be subclassed by the plugin's implementation of. [More...](classjuce_1_1AudioProcessorEditorARAExtension.html#details) |
| struct | [AAXClientExtensions](structjuce_1_1AAXClientExtensions.html) |
|  | An interface to allow an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins.") to implement extended AAX-specific functionality. [More...](structjuce_1_1AAXClientExtensions.html#details) |
| class | [AudioParameterBoolAttributes](classjuce_1_1AudioParameterBoolAttributes.html) |
|  | Properties of an [AudioParameterBool](classjuce_1_1AudioParameterBool.html "Provides a class of AudioProcessorParameter that can be used as a boolean value."). [More...](classjuce_1_1AudioParameterBoolAttributes.html#details) |
| class | [AudioParameterBool](classjuce_1_1AudioParameterBool.html) |
|  | Provides a class of [AudioProcessorParameter](classjuce_1_1AudioProcessorParameter.html "An abstract base class for parameter objects that can be added to an AudioProcessor.") that can be used as a boolean value. [More...](classjuce_1_1AudioParameterBool.html#details) |
| class | [AudioParameterChoiceAttributes](classjuce_1_1AudioParameterChoiceAttributes.html) |
|  | Properties of an [AudioParameterChoice](classjuce_1_1AudioParameterChoice.html "Provides a class of AudioProcessorParameter that can be used to select an indexed,..."). [More...](classjuce_1_1AudioParameterChoiceAttributes.html#details) |
| class | [AudioParameterChoice](classjuce_1_1AudioParameterChoice.html) |
|  | Provides a class of [AudioProcessorParameter](classjuce_1_1AudioProcessorParameter.html "An abstract base class for parameter objects that can be added to an AudioProcessor.") that can be used to select an indexed, named choice from a list. [More...](classjuce_1_1AudioParameterChoice.html#details) |
| class | [AudioParameterFloatAttributes](classjuce_1_1AudioParameterFloatAttributes.html) |
|  | Properties of an [AudioParameterFloat](classjuce_1_1AudioParameterFloat.html "A subclass of AudioProcessorParameter that provides an easy way to create a parameter which maps onto..."). [More...](classjuce_1_1AudioParameterFloatAttributes.html#details) |
| class | [AudioParameterFloat](classjuce_1_1AudioParameterFloat.html) |
|  | A subclass of [AudioProcessorParameter](classjuce_1_1AudioProcessorParameter.html "An abstract base class for parameter objects that can be added to an AudioProcessor.") that provides an easy way to create a parameter which maps onto a given [NormalisableRange](classjuce_1_1NormalisableRange.html "Represents a mapping between an arbitrary range of values and a normalised 0->1 range."). [More...](classjuce_1_1AudioParameterFloat.html#details) |
| class | [AudioParameterIntAttributes](classjuce_1_1AudioParameterIntAttributes.html) |
|  | Properties of an [AudioParameterInt](classjuce_1_1AudioParameterInt.html "Provides a class of AudioProcessorParameter that can be used as an integer value with a given range."). [More...](classjuce_1_1AudioParameterIntAttributes.html#details) |
| class | [AudioParameterInt](classjuce_1_1AudioParameterInt.html) |
|  | Provides a class of [AudioProcessorParameter](classjuce_1_1AudioProcessorParameter.html "An abstract base class for parameter objects that can be added to an AudioProcessor.") that can be used as an integer value with a given range. [More...](classjuce_1_1AudioParameterInt.html#details) |
| class | [ParameterID](classjuce_1_1ParameterID.html) |
|  | Combines a parameter ID and a version hint. [More...](classjuce_1_1ParameterID.html#details) |
| class | [AudioProcessorParameterWithIDAttributes](classjuce_1_1AudioProcessorParameterWithIDAttributes.html) |
|  | An instance of this class may be passed to the constructor of an [AudioProcessorParameterWithID](classjuce_1_1AudioProcessorParameterWithID.html "This abstract base class is used by some AudioProcessorParameter helper classes.") to set optional characteristics of that parameter. [More...](classjuce_1_1AudioProcessorParameterWithIDAttributes.html#details) |
| class | [AudioProcessorParameterWithID](classjuce_1_1AudioProcessorParameterWithID.html) |
|  | This abstract base class is used by some [AudioProcessorParameter](classjuce_1_1AudioProcessorParameter.html "An abstract base class for parameter objects that can be added to an AudioProcessor.") helper classes. [More...](classjuce_1_1AudioProcessorParameterWithID.html#details) |
| struct | [ExtensionsVisitor](structjuce_1_1ExtensionsVisitor.html) |
|  | Create a derived implementation of this class and pass it to [AudioPluginInstance::getExtensions()](classjuce_1_1AudioPluginInstance.html#a1330945fbdb8c5533322b9b67b93b7cd "Allows retrieval of information related to the inner workings of a particular plugin format,...") to retrieve format-specific information about a plugin instance. [More...](structjuce_1_1ExtensionsVisitor.html#details) |
| class | [RangedAudioParameterAttributes](classjuce_1_1RangedAudioParameterAttributes.html) |
| class | [RangedAudioParameter](classjuce_1_1RangedAudioParameter.html) |
|  | This abstract base class is used by some [AudioProcessorParameter](classjuce_1_1AudioProcessorParameter.html "An abstract base class for parameter objects that can be added to an AudioProcessor.") helper classes. [More...](classjuce_1_1RangedAudioParameter.html#details) |
| struct | [VST2ClientExtensions](structjuce_1_1VST2ClientExtensions.html) |
|  | An interface to allow an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins.") to implement extended VST2-specific functionality. [More...](structjuce_1_1VST2ClientExtensions.html#details) |
| struct | [VST3ClientExtensions](structjuce_1_1VST3ClientExtensions.html) |
|  | An interface to allow an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins.") to implement extended VST3-specific functionality. [More...](structjuce_1_1VST3ClientExtensions.html#details) |
| struct | [VST3Interface](structjuce_1_1VST3Interface.html) |
|  | Useful functions and classes for defining VST3 Interface Ids. [More...](structjuce_1_1VST3Interface.html#details) |
| class | [AudioCDBurner](classjuce_1_1AudioCDBurner.html) |
| class | [AudioCDReader](classjuce_1_1AudioCDReader.html) |
|  | A type of [AudioFormatReader](classjuce_1_1AudioFormatReader.html "Reads samples from an audio file stream.") that reads from an audio CD. [More...](classjuce_1_1AudioCDReader.html#details) |
| class | [AudioAppComponent](classjuce_1_1AudioAppComponent.html) |
|  | A base class for writing audio apps that stream from the audio i/o devices. [More...](classjuce_1_1AudioAppComponent.html#details) |
| class | [AudioDeviceSelectorComponent](classjuce_1_1AudioDeviceSelectorComponent.html) |
|  | A component containing controls to let the user change the audio settings of an [AudioDeviceManager](classjuce_1_1AudioDeviceManager.html "Manages the state of some audio and midi i/o devices.") object. [More...](classjuce_1_1AudioDeviceSelectorComponent.html#details) |
| class | [AudioThumbnail](classjuce_1_1AudioThumbnail.html) |
|  | Makes it easy to quickly draw scaled views of the waveform shape of an audio file. [More...](classjuce_1_1AudioThumbnail.html#details) |
| class | [AudioThumbnailBase](classjuce_1_1AudioThumbnailBase.html) |
|  | Provides a base for classes that can store and draw scaled views of an audio waveform. [More...](classjuce_1_1AudioThumbnailBase.html#details) |
| class | [AudioThumbnailCache](classjuce_1_1AudioThumbnailCache.html) |
|  | An instance of this class is used to manage multiple [AudioThumbnail](classjuce_1_1AudioThumbnail.html "Makes it easy to quickly draw scaled views of the waveform shape of an audio file.") objects. [More...](classjuce_1_1AudioThumbnailCache.html#details) |
| class | [AudioVisualiserComponent](classjuce_1_1AudioVisualiserComponent.html) |
|  | A simple component that can be used to show a scrolling waveform of audio data. [More...](classjuce_1_1AudioVisualiserComponent.html#details) |
| class | [BluetoothMidiDevicePairingDialogue](classjuce_1_1BluetoothMidiDevicePairingDialogue.html) |
|  | Opens a Bluetooth MIDI pairing dialogue that allows the user to view and connect to Bluetooth MIDI devices that are currently found nearby. [More...](classjuce_1_1BluetoothMidiDevicePairingDialogue.html#details) |
| class | [KeyboardComponentBase](classjuce_1_1KeyboardComponentBase.html) |
|  | A base class for drawing a custom MIDI keyboard component. [More...](classjuce_1_1KeyboardComponentBase.html#details) |
| class | [MidiKeyboardComponent](classjuce_1_1MidiKeyboardComponent.html) |
|  | A component that displays a piano keyboard, whose notes can be clicked on. [More...](classjuce_1_1MidiKeyboardComponent.html#details) |
| class | [MPEKeyboardComponent](classjuce_1_1MPEKeyboardComponent.html) |
|  | A component that displays an MPE-compatible keyboard, whose notes can be clicked on. [More...](classjuce_1_1MPEKeyboardComponent.html#details) |
| class | [AudioProcessorPlayer](classjuce_1_1AudioProcessorPlayer.html) |
|  | An [AudioIODeviceCallback](classjuce_1_1AudioIODeviceCallback.html "One of these is passed to an AudioIODevice object to stream the audio data in and out.") object which streams audio through an [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins."). [More...](classjuce_1_1AudioProcessorPlayer.html#details) |
| class | [SoundPlayer](classjuce_1_1SoundPlayer.html) |
|  | A simple sound player that you can add to the [AudioDeviceManager](classjuce_1_1AudioDeviceManager.html "Manages the state of some audio and midi i/o devices.") to play simple sounds. [More...](classjuce_1_1SoundPlayer.html#details) |
| class | [Box2DRenderer](classjuce_1_1Box2DRenderer.html) |
|  | A simple implementation of the b2Draw class, used to draw a Box2D world. [More...](classjuce_1_1Box2DRenderer.html#details) |
| class | [AbstractFifo](classjuce_1_1AbstractFifo.html) |
|  | Encapsulates the logic required to implement a lock-free FIFO. [More...](classjuce_1_1AbstractFifo.html#details) |
| class | [Array](classjuce_1_1Array.html) |
|  | Holds a resizable array of primitive or copy-by-value objects. [More...](classjuce_1_1Array.html#details) |
| class | [ArrayAllocationBase](classjuce_1_1ArrayAllocationBase.html) |
|  | Implements some basic array storage allocation functions. [More...](classjuce_1_1ArrayAllocationBase.html#details) |
| class | [ArrayBase](classjuce_1_1ArrayBase.html) |
|  | A basic object container. [More...](classjuce_1_1ArrayBase.html#details) |
| class | [DynamicObject](classjuce_1_1DynamicObject.html) |
|  | Represents a dynamically implemented object. [More...](classjuce_1_1DynamicObject.html#details) |
| class | [DefaultElementComparator](classjuce_1_1DefaultElementComparator.html) |
|  | A simple ElementComparator class that can be used to sort an array of objects that support the '<' operator. [More...](classjuce_1_1DefaultElementComparator.html#details) |
| struct | [Enumerated](structjuce_1_1Enumerated.html) |
|  | Returned when dereferencing an [EnumerateIterator](classjuce_1_1EnumerateIterator.html "An iterator that wraps some other iterator, keeping track of the relative position of that iterator b..."). [More...](structjuce_1_1Enumerated.html#details) |
| class | [EnumerateIterator](classjuce_1_1EnumerateIterator.html) |
|  | An iterator that wraps some other iterator, keeping track of the relative position of that iterator based on calls to arithmetic operators such as [operator++()](classjuce_1_1EnumerateIterator.html#a31fc51f528e26420ca229208e0307f31 "Increments the iterator and the index."), [operator--()](classjuce_1_1EnumerateIterator.html#aad773f8c10b7283663170f4c940d2a89 "Decrements the iterator and the index."), [operator+()](classjuce_1_1EnumerateIterator.html#ab61c70044de8361c7364e7a38ff2e8bf "Returns the result of adding an integral value to this iterator."), and [operator-()](classjuce_1_1EnumerateIterator.html#af7f23a49adbf1af03b7a1e94a8853bdd "Subtracts another enumerate iterator from this one, producing the same result as subtracting the two ..."). [More...](classjuce_1_1EnumerateIterator.html#details) |
| class | [IteratorPair](classjuce_1_1IteratorPair.html) |
|  | Wraps a pair of iterators, providing member [begin()](classjuce_1_1IteratorPair.html#afbddc3069c60a412cef90b7569961ed5 "Returns the begin iterator.") and [end()](classjuce_1_1IteratorPair.html#ab03b1113e1d3824afe221d044fd07d65 "Returns the end iterator.") functions that return those iterators. [More...](classjuce_1_1IteratorPair.html#details) |
| class | [FixedSizeFunction< len, Ret(Args...)>](classjuce_1_1FixedSizeFunction_3_01len_00_01Ret_07Args_8_8_8_08_4.html) |
|  | A type similar to std::function that holds a callable object. [More...](classjuce_1_1FixedSizeFunction_3_01len_00_01Ret_07Args_8_8_8_08_4.html#details) |
| struct | [DefaultHashFunctions](structjuce_1_1DefaultHashFunctions.html) |
|  | A simple class to generate hash functions for some primitive types, intended for use with the [HashMap](classjuce_1_1HashMap.html "Holds a set of mappings between some key/value pairs.") class. [More...](structjuce_1_1DefaultHashFunctions.html#details) |
| class | [HashMap](classjuce_1_1HashMap.html) |
|  | Holds a set of mappings between some key/value pairs. [More...](classjuce_1_1HashMap.html#details) |
| class | [LinkedListPointer](classjuce_1_1LinkedListPointer.html) |
|  | Helps to manipulate singly-linked lists of objects. [More...](classjuce_1_1LinkedListPointer.html#details) |
| class | [ListenerList](classjuce_1_1ListenerList.html) |
|  | Holds a set of objects and can invoke a member function callback on each object in the set with a single call. [More...](classjuce_1_1ListenerList.html#details) |
| class | [LightweightListenerList](classjuce_1_1LightweightListenerList.html) |
|  | A lightweight version of the [ListenerList](classjuce_1_1ListenerList.html "Holds a set of objects and can invoke a member function callback on each object in the set with a sin...") that doesn't provide any guarantees when mutating the list from a callback, but allows callbacks to be triggered concurrently without a mutex. [More...](classjuce_1_1LightweightListenerList.html#details) |
| class | [NamedValueSet](classjuce_1_1NamedValueSet.html) |
|  | Holds a set of named var objects. [More...](classjuce_1_1NamedValueSet.html#details) |
| class | [Optional](classjuce_1_1Optional.html) |
|  | A simple optional type. [More...](classjuce_1_1Optional.html#details) |
| class | [OwnedArray](classjuce_1_1OwnedArray.html) |
|  | An array designed for holding objects. [More...](classjuce_1_1OwnedArray.html#details) |
| class | [PropertySet](classjuce_1_1PropertySet.html) |
|  | A set of named property values, which can be strings, integers, floating point, etc. [More...](classjuce_1_1PropertySet.html#details) |
| class | [ReferenceCountedArray](classjuce_1_1ReferenceCountedArray.html) |
|  | Holds a list of objects derived from [ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html "A base class which provides methods for reference-counting."), or which implement basic reference-count handling methods. [More...](classjuce_1_1ReferenceCountedArray.html#details) |
| class | [ScopedValueSetter](classjuce_1_1ScopedValueSetter.html) |
|  | Helper class providing an RAII-based mechanism for temporarily setting and then re-setting a value. [More...](classjuce_1_1ScopedValueSetter.html#details) |
| class | [SingleThreadedAbstractFifo](classjuce_1_1SingleThreadedAbstractFifo.html) |
|  | Encapsulates the logic for a single-threaded FIFO. [More...](classjuce_1_1SingleThreadedAbstractFifo.html#details) |
| class | [SortedSet](classjuce_1_1SortedSet.html) |
|  | Holds a set of unique primitive objects, such as ints or doubles. [More...](classjuce_1_1SortedSet.html#details) |
| class | [Span](classjuce_1_1Span.html) |
|  | A non-owning view over contiguous objects stored in an [Array](classjuce_1_1Array.html "Holds a resizable array of primitive or copy-by-value objects.") or vector or other similar container. [More...](classjuce_1_1Span.html#details) |
| class | [SparseSet](classjuce_1_1SparseSet.html) |
|  | Holds a set of primitive values, storing them as a set of ranges. [More...](classjuce_1_1SparseSet.html#details) |
| class | [var](classjuce_1_1var.html) |
|  | A variant class, that can be used to hold a range of primitive values. [More...](classjuce_1_1var.html#details) |
| class | [AndroidDocumentInfo](classjuce_1_1AndroidDocumentInfo.html) |
|  | Some information about a document. [More...](classjuce_1_1AndroidDocumentInfo.html#details) |
| class | [AndroidDocumentPermission](classjuce_1_1AndroidDocumentPermission.html) |
|  | Represents a permission granted to an application to read and/or write to a particular document or tree. [More...](classjuce_1_1AndroidDocumentPermission.html#details) |
| class | [AndroidDocument](classjuce_1_1AndroidDocument.html) |
|  | Provides access to a document on Android devices. [More...](classjuce_1_1AndroidDocument.html#details) |
| class | [AndroidDocumentIterator](classjuce_1_1AndroidDocumentIterator.html) |
|  | An iterator that visits child documents in a directory. [More...](classjuce_1_1AndroidDocumentIterator.html#details) |
| class | [File](classjuce_1_1File.html) |
|  | Represents a local file or directory. [More...](classjuce_1_1File.html#details) |
| class | [FileFilter](classjuce_1_1FileFilter.html) |
|  | Interface for deciding which files are suitable for something. [More...](classjuce_1_1FileFilter.html#details) |
| class | [FileInputStream](classjuce_1_1FileInputStream.html) |
|  | An input stream that reads from a local file. [More...](classjuce_1_1FileInputStream.html#details) |
| class | [FileOutputStream](classjuce_1_1FileOutputStream.html) |
|  | An output stream that writes into a local file. [More...](classjuce_1_1FileOutputStream.html#details) |
| class | [FileSearchPath](classjuce_1_1FileSearchPath.html) |
|  | Represents a set of folders that make up a search path. [More...](classjuce_1_1FileSearchPath.html#details) |
| class | [MemoryMappedFile](classjuce_1_1MemoryMappedFile.html) |
|  | Maps a file into virtual memory for easy reading and/or writing. [More...](classjuce_1_1MemoryMappedFile.html#details) |
| class | [DirectoryEntry](classjuce_1_1DirectoryEntry.html) |
|  | Describes the attributes of a file or folder. [More...](classjuce_1_1DirectoryEntry.html#details) |
| class | [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) |
|  | Allows iterating over files and folders using C++11 range-for syntax. [More...](classjuce_1_1RangedDirectoryIterator.html#details) |
| class | [TemporaryFile](classjuce_1_1TemporaryFile.html) |
|  | Manages a temporary file, which will be deleted when this object is deleted. [More...](classjuce_1_1TemporaryFile.html#details) |
| class | [WildcardFileFilter](classjuce_1_1WildcardFileFilter.html) |
|  | A type of [FileFilter](classjuce_1_1FileFilter.html "Interface for deciding which files are suitable for something.") that works by wildcard pattern matching. [More...](classjuce_1_1WildcardFileFilter.html#details) |
| class | [JSON](classjuce_1_1JSON.html) |
|  | Contains static methods for converting JSON-formatted text to and from var objects. [More...](classjuce_1_1JSON.html#details) |
| class | [ToVarOptions](classjuce_1_1ToVarOptions.html) |
|  | Options that control conversion from arbitrary types to [juce::var](classjuce_1_1var.html "A variant class, that can be used to hold a range of primitive values."). [More...](classjuce_1_1ToVarOptions.html#details) |
| class | [ToVar](classjuce_1_1ToVar.html) |
|  | Allows converting an object of arbitrary type to var. [More...](classjuce_1_1ToVar.html#details) |
| class | [FromVar](classjuce_1_1FromVar.html) |
|  | Allows converting a var to an object of arbitrary type. [More...](classjuce_1_1FromVar.html#details) |
| struct | [VariantConverter](structjuce_1_1VariantConverter.html) |
|  | This template-overloaded class can be used to convert between var and custom types. [More...](structjuce_1_1VariantConverter.html#details) |
| struct | [StrictVariantConverter](structjuce_1_1StrictVariantConverter.html) |
|  | A helper type that can be used to implement specialisations of [VariantConverter](structjuce_1_1VariantConverter.html "This template-overloaded class can be used to convert between var and custom types.") that use [FromVar::convert](classjuce_1_1FromVar.html#a7328a11d94dd06353f77d75c2e5bb3a9 "Attempts to convert a var to an instance of type T.") and [ToVar::convert](classjuce_1_1ToVar.html#ae4a0ee27fe63676745615072045516be "Attempts to convert the argument to a var using the serialisation utilities specified for that type.") internally. [More...](structjuce_1_1StrictVariantConverter.html#details) |
| struct | [JSONUtils](structjuce_1_1JSONUtils.html) |
|  | A mini namespace to hold utility functions for working with juce::vars. [More...](structjuce_1_1JSONUtils.html#details) |
| class | [FileLogger](classjuce_1_1FileLogger.html) |
|  | A simple implementation of a [Logger](classjuce_1_1Logger.html "Acts as an application-wide logging class.") that writes to a file. [More...](classjuce_1_1FileLogger.html#details) |
| class | [Logger](classjuce_1_1Logger.html) |
|  | Acts as an application-wide logging class. [More...](classjuce_1_1Logger.html#details) |
| class | [BigInteger](classjuce_1_1BigInteger.html) |
|  | An arbitrarily large integer class. [More...](classjuce_1_1BigInteger.html#details) |
| class | [Expression](classjuce_1_1Expression.html) |
|  | A class for dynamically evaluating simple numeric expressions. [More...](classjuce_1_1Expression.html#details) |
| struct | [MathConstants](structjuce_1_1MathConstants.html) |
|  | Commonly used mathematical constants. [More...](structjuce_1_1MathConstants.html#details) |
| class | [Tolerance](classjuce_1_1Tolerance.html) |
|  | A class encapsulating both relative and absolute tolerances for use in floating-point comparisons. [More...](classjuce_1_1Tolerance.html#details) |
| class | [NormalisableRange](classjuce_1_1NormalisableRange.html) |
|  | Represents a mapping between an arbitrary range of values and a normalised 0->1 range. [More...](classjuce_1_1NormalisableRange.html#details) |
| class | [Random](classjuce_1_1Random.html) |
|  | A random number generator. [More...](classjuce_1_1Random.html#details) |
| class | [Range](classjuce_1_1Range.html) |
|  | A general-purpose range object, that simply represents any linear range with a start and end point. [More...](classjuce_1_1Range.html#details) |
| class | [StatisticsAccumulator](classjuce_1_1StatisticsAccumulator.html) |
|  | A class that measures various statistics about a series of floating point values that it is given. [More...](classjuce_1_1StatisticsAccumulator.html#details) |
| struct | [Atomic](structjuce_1_1Atomic.html) |
|  | A simple wrapper around std::atomic. [More...](structjuce_1_1Atomic.html#details) |
| class | [ByteOrder](classjuce_1_1ByteOrder.html) |
|  | Contains static methods for converting the byte order between different endiannesses. [More...](classjuce_1_1ByteOrder.html#details) |
| struct | [ContainerDeletePolicy](structjuce_1_1ContainerDeletePolicy.html) |
|  | Used by container classes as an indirect way to delete an object of a particular type. [More...](structjuce_1_1ContainerDeletePolicy.html#details) |
| class | [CopyableHeapBlock](classjuce_1_1CopyableHeapBlock.html) |
|  | Wraps a [HeapBlock](classjuce_1_1HeapBlock.html "Very simple container class to hold a pointer to some data on the heap."), but additionally provides a copy constructor and remembers its size. [More...](classjuce_1_1CopyableHeapBlock.html#details) |
| class | [HeapBlock](classjuce_1_1HeapBlock.html) |
|  | Very simple container class to hold a pointer to some data on the heap. [More...](classjuce_1_1HeapBlock.html#details) |
| class | [HeavyweightLeakedObjectDetector](classjuce_1_1HeavyweightLeakedObjectDetector.html) |
|  | This class is a useful way of tracking down hard to find memory leaks when the regular [LeakedObjectDetector](classjuce_1_1LeakedObjectDetector.html "Embedding an instance of this class inside another class can be used as a low-overhead way of detecti...") isn't enough. [More...](classjuce_1_1HeavyweightLeakedObjectDetector.html#details) |
| class | [LeakedObjectDetector](classjuce_1_1LeakedObjectDetector.html) |
|  | Embedding an instance of this class inside another class can be used as a low-overhead way of detecting leaked instances. [More...](classjuce_1_1LeakedObjectDetector.html#details) |
| class | [ScopedAutoReleasePool](classjuce_1_1ScopedAutoReleasePool.html) |
|  | A handy C++ wrapper that creates and deletes an NSAutoreleasePool object using RAII. [More...](classjuce_1_1ScopedAutoReleasePool.html#details) |
| class | [MemoryBlock](classjuce_1_1MemoryBlock.html) |
|  | A class to hold a resizable block of raw data. [More...](classjuce_1_1MemoryBlock.html#details) |
| class | [OptionalScopedPointer](classjuce_1_1OptionalScopedPointer.html) |
|  | Holds a pointer to an object which can optionally be deleted when this pointer goes out of scope. [More...](classjuce_1_1OptionalScopedPointer.html#details) |
| class | [ReferenceCountedObject](classjuce_1_1ReferenceCountedObject.html) |
|  | A base class which provides methods for reference-counting. [More...](classjuce_1_1ReferenceCountedObject.html#details) |
| class | [SingleThreadedReferenceCountedObject](classjuce_1_1SingleThreadedReferenceCountedObject.html) |
|  | Adds reference-counting to an object. [More...](classjuce_1_1SingleThreadedReferenceCountedObject.html#details) |
| class | [ReferenceCountedObjectPtr](classjuce_1_1ReferenceCountedObjectPtr.html) |
|  | A smart-pointer class which points to a reference-counted object. [More...](classjuce_1_1ReferenceCountedObjectPtr.html#details) |
| struct | [Reservoir](structjuce_1_1Reservoir.html) |
|  | Helper functions for managing buffered readers. [More...](structjuce_1_1Reservoir.html#details) |
| class | [SharedResourcePointer](classjuce_1_1SharedResourcePointer.html) |
|  | A smart-pointer that automatically creates and manages the lifetime of a shared static instance of a class. [More...](classjuce_1_1SharedResourcePointer.html#details) |
| struct | [SingletonHolder](structjuce_1_1SingletonHolder.html) |
|  | Used by the JUCE\_DECLARE\_SINGLETON macros to manage a static pointer to a singleton instance. [More...](structjuce_1_1SingletonHolder.html#details) |
| class | [WeakReference](classjuce_1_1WeakReference.html) |
|  | This class acts as a pointer which will automatically become null if the object to which it points is deleted. [More...](classjuce_1_1WeakReference.html#details) |
| struct | [ArgumentList](structjuce_1_1ArgumentList.html) |
|  | Holds a list of command-line arguments, and provides useful methods for searching and operating on them. [More...](structjuce_1_1ArgumentList.html#details) |
| struct | [ConsoleApplication](structjuce_1_1ConsoleApplication.html) |
|  | Represents a the set of commands that a console app can perform, and provides helper functions for performing them. [More...](structjuce_1_1ConsoleApplication.html#details) |
| struct | [NullCheckedInvocation](structjuce_1_1NullCheckedInvocation.html) |
|  | Some helper methods for checking a callable object before invoking with the specified arguments. [More...](structjuce_1_1NullCheckedInvocation.html#details) |
| class | [OptionsBuilder](classjuce_1_1OptionsBuilder.html) |
|  | A base class for building Options. [More...](classjuce_1_1OptionsBuilder.html#details) |
| struct | [OrderedContainerHelpers](structjuce_1_1OrderedContainerHelpers.html) |
|  | A helper struct providing functions for managing sorted containers. [More...](structjuce_1_1OrderedContainerHelpers.html#details) |
| class | [Result](classjuce_1_1Result.html) |
|  | Represents the 'success' or 'failure' of an operation, and holds an associated error message to describe the error when there's a failure. [More...](classjuce_1_1Result.html#details) |
| class | [RuntimePermissions](classjuce_1_1RuntimePermissions.html) |
| struct | [ScopeGuard](structjuce_1_1ScopeGuard.html) |
|  | An easy way to ensure that a function is called at the end of the current scope. [More...](structjuce_1_1ScopeGuard.html#details) |
| class | [ErasedScopeGuard](classjuce_1_1ErasedScopeGuard.html) |
|  | A [ScopeGuard](structjuce_1_1ScopeGuard.html "An easy way to ensure that a function is called at the end of the current scope.") that uses a std::function internally to allow type erasure. [More...](classjuce_1_1ErasedScopeGuard.html#details) |
| class | [Uuid](classjuce_1_1Uuid.html) |
|  | A universally unique 128-bit identifier. [More...](classjuce_1_1Uuid.html#details) |
| class | [WindowsRegistry](classjuce_1_1WindowsRegistry.html) |
|  | Contains some static helper functions for manipulating the MS Windows registry (Only available on Windows, of course!). [More...](classjuce_1_1WindowsRegistry.html#details) |
| class | [IPAddress](classjuce_1_1IPAddress.html) |
|  | Represents an IP address. [More...](classjuce_1_1IPAddress.html#details) |
| class | [MACAddress](classjuce_1_1MACAddress.html) |
|  | Represents a MAC network card adapter address ID. [More...](classjuce_1_1MACAddress.html#details) |
| class | [NamedPipe](classjuce_1_1NamedPipe.html) |
|  | A cross-process pipe that can have data written to and read from it. [More...](classjuce_1_1NamedPipe.html#details) |
| class | [SocketOptions](classjuce_1_1SocketOptions.html) |
|  | Options used for the configuration of the underlying system socket in the [StreamingSocket](classjuce_1_1StreamingSocket.html "A wrapper for a streaming (TCP) socket.") and [DatagramSocket](classjuce_1_1DatagramSocket.html "A wrapper for a datagram (UDP) socket.") classes. [More...](classjuce_1_1SocketOptions.html#details) |
| class | [StreamingSocket](classjuce_1_1StreamingSocket.html) |
|  | A wrapper for a streaming (TCP) socket. [More...](classjuce_1_1StreamingSocket.html#details) |
| class | [DatagramSocket](classjuce_1_1DatagramSocket.html) |
|  | A wrapper for a datagram (UDP) socket. [More...](classjuce_1_1DatagramSocket.html#details) |
| class | [URL](classjuce_1_1URL.html) |
|  | Represents a [URL](classjuce_1_1URL.html "Represents a URL and has a bunch of useful functions to manipulate it.") and has a bunch of useful functions to manipulate it. [More...](classjuce_1_1URL.html#details) |
| class | [WebInputStream](classjuce_1_1WebInputStream.html) |
|  | An [InputStream](classjuce_1_1InputStream.html "The base class for streams that read data.") which can be used to read from a given [URL](classjuce_1_1URL.html "Represents a URL and has a bunch of useful functions to manipulate it."). [More...](classjuce_1_1WebInputStream.html#details) |
| struct | [SerialisationTraits](structjuce_1_1SerialisationTraits.html) |
|  | Allows serialisation functions to be attached to a specific type without having to modify the declaration of that type. [More...](structjuce_1_1SerialisationTraits.html#details) |
| struct | [Named](structjuce_1_1Named.html) |
|  | Combines an object with a name. [More...](structjuce_1_1Named.html#details) |
| struct | [SerialisationSize](structjuce_1_1SerialisationSize.html) |
|  | Holds a reference to some kind of size value, used to indicate that an object being marshalled is of variable size (e.g. [More...](structjuce_1_1SerialisationSize.html#details) |
| class | [AndroidDocumentInputSource](classjuce_1_1AndroidDocumentInputSource.html) |
|  | An [InputSource](classjuce_1_1InputSource.html "A lightweight object that can create a stream to read some kind of resource.") backed by an [AndroidDocument](classjuce_1_1AndroidDocument.html "Provides access to a document on Android devices."). [More...](classjuce_1_1AndroidDocumentInputSource.html#details) |
| class | [BufferedInputStream](classjuce_1_1BufferedInputStream.html) |
|  | Wraps another input stream, and reads from it using an intermediate buffer. [More...](classjuce_1_1BufferedInputStream.html#details) |
| class | [FileInputSource](classjuce_1_1FileInputSource.html) |
|  | A type of [InputSource](classjuce_1_1InputSource.html "A lightweight object that can create a stream to read some kind of resource.") that represents a normal file. [More...](classjuce_1_1FileInputSource.html#details) |
| class | [InputSource](classjuce_1_1InputSource.html) |
|  | A lightweight object that can create a stream to read some kind of resource. [More...](classjuce_1_1InputSource.html#details) |
| class | [InputStream](classjuce_1_1InputStream.html) |
|  | The base class for streams that read data. [More...](classjuce_1_1InputStream.html#details) |
| class | [MemoryInputStream](classjuce_1_1MemoryInputStream.html) |
|  | Allows a block of data to be accessed as a stream. [More...](classjuce_1_1MemoryInputStream.html#details) |
| class | [MemoryOutputStream](classjuce_1_1MemoryOutputStream.html) |
|  | Writes data to an internal memory buffer, which grows as required. [More...](classjuce_1_1MemoryOutputStream.html#details) |
| class | [OutputStream](classjuce_1_1OutputStream.html) |
|  | The base class for streams that write data to some kind of destination. [More...](classjuce_1_1OutputStream.html#details) |
| class | [SubregionStream](classjuce_1_1SubregionStream.html) |
|  | Wraps another input stream, and reads from a specific part of it. [More...](classjuce_1_1SubregionStream.html#details) |
| class | [URLInputSource](classjuce_1_1URLInputSource.html) |
|  | A type of [InputSource](classjuce_1_1InputSource.html "A lightweight object that can create a stream to read some kind of resource.") that represents a [URL](classjuce_1_1URL.html "Represents a URL and has a bunch of useful functions to manipulate it."). [More...](classjuce_1_1URLInputSource.html#details) |
| class | [SystemStats](classjuce_1_1SystemStats.html) |
|  | Contains methods for finding out about the current hardware and OS configuration. [More...](classjuce_1_1SystemStats.html#details) |
| struct | [Base64](structjuce_1_1Base64.html) |
|  | Contains some static methods for converting between binary and the standard base-64 encoding format. [More...](structjuce_1_1Base64.html#details) |
| class | [CharacterFunctions](classjuce_1_1CharacterFunctions.html) |
|  | A collection of functions for manipulating characters and character strings. [More...](classjuce_1_1CharacterFunctions.html#details) |
| class | [CharPointer\_ASCII](classjuce_1_1CharPointer__ASCII.html) |
|  | Wraps a pointer to a null-terminated ASCII character string, and provides various methods to operate on the data. [More...](classjuce_1_1CharPointer__ASCII.html#details) |
| class | [CharPointer\_UTF16](classjuce_1_1CharPointer__UTF16.html) |
|  | Wraps a pointer to a null-terminated UTF-16 character string, and provides various methods to operate on the data. [More...](classjuce_1_1CharPointer__UTF16.html#details) |
| class | [CharPointer\_UTF32](classjuce_1_1CharPointer__UTF32.html) |
|  | Wraps a pointer to a null-terminated UTF-32 character string, and provides various methods to operate on the data. [More...](classjuce_1_1CharPointer__UTF32.html#details) |
| class | [CharPointer\_UTF8](classjuce_1_1CharPointer__UTF8.html) |
|  | Wraps a pointer to a null-terminated UTF-8 character string, and provides various methods to operate on the data. [More...](classjuce_1_1CharPointer__UTF8.html#details) |
| class | [Identifier](classjuce_1_1Identifier.html) |
|  | Represents a string identifier, designed for accessing properties by name. [More...](classjuce_1_1Identifier.html#details) |
| class | [LocalisedStrings](classjuce_1_1LocalisedStrings.html) |
|  | Used to convert strings to localised foreign-language versions. [More...](classjuce_1_1LocalisedStrings.html#details) |
| class | [NewLine](classjuce_1_1NewLine.html) |
|  | This class is used for represent a new-line character sequence. [More...](classjuce_1_1NewLine.html#details) |
| class | [String](classjuce_1_1String.html) |
|  | The JUCE [String](classjuce_1_1String.html "The JUCE String class!") class! [More...](classjuce_1_1String.html#details) |
| class | [StringArray](classjuce_1_1StringArray.html) |
|  | A special array for holding a list of strings. [More...](classjuce_1_1StringArray.html#details) |
| class | [StringPairArray](classjuce_1_1StringPairArray.html) |
|  | A container for holding a set of strings which are keyed by another string. [More...](classjuce_1_1StringPairArray.html#details) |
| class | [StringPool](classjuce_1_1StringPool.html) |
|  | A [StringPool](classjuce_1_1StringPool.html "A StringPool holds a set of shared strings, which reduces storage overheads and improves comparison s...") holds a set of shared strings, which reduces storage overheads and improves comparison speed when dealing with many duplicate strings. [More...](classjuce_1_1StringPool.html#details) |
| class | [StringRef](classjuce_1_1StringRef.html) |
|  | A simple class for holding temporary references to a string literal or [String](classjuce_1_1String.html "The JUCE String class!"). [More...](classjuce_1_1StringRef.html#details) |
| class | [TextDiff](classjuce_1_1TextDiff.html) |
|  | Calculates and applies a sequence of changes to convert one text string into another. [More...](classjuce_1_1TextDiff.html#details) |
| class | [ChildProcess](classjuce_1_1ChildProcess.html) |
|  | Launches and monitors a child process. [More...](classjuce_1_1ChildProcess.html#details) |
| class | [CriticalSection](classjuce_1_1CriticalSection.html) |
|  | A re-entrant mutex. [More...](classjuce_1_1CriticalSection.html#details) |
| class | [DummyCriticalSection](classjuce_1_1DummyCriticalSection.html) |
|  | A class that can be used in place of a real [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.") object, but which doesn't perform any locking. [More...](classjuce_1_1DummyCriticalSection.html#details) |
| class | [DynamicLibrary](classjuce_1_1DynamicLibrary.html) |
|  | Handles the opening and closing of DLLs. [More...](classjuce_1_1DynamicLibrary.html#details) |
| class | [HighResolutionTimer](classjuce_1_1HighResolutionTimer.html) |
|  | A high-resolution periodic timer. [More...](classjuce_1_1HighResolutionTimer.html#details) |
| class | [InterProcessLock](classjuce_1_1InterProcessLock.html) |
|  | Acts as a critical section which processes can use to block each other. [More...](classjuce_1_1InterProcessLock.html#details) |
| class | [Process](classjuce_1_1Process.html) |
|  | Represents the current executable's process. [More...](classjuce_1_1Process.html#details) |
| class | [ReadWriteLock](classjuce_1_1ReadWriteLock.html) |
|  | A critical section that allows multiple simultaneous readers. [More...](classjuce_1_1ReadWriteLock.html#details) |
| class | [GenericScopedLock](classjuce_1_1GenericScopedLock.html) |
|  | Automatically locks and unlocks a mutex object. [More...](classjuce_1_1GenericScopedLock.html#details) |
| class | [GenericScopedUnlock](classjuce_1_1GenericScopedUnlock.html) |
|  | Automatically unlocks and re-locks a mutex object. [More...](classjuce_1_1GenericScopedUnlock.html#details) |
| class | [GenericScopedTryLock](classjuce_1_1GenericScopedTryLock.html) |
|  | Automatically locks and unlocks a mutex object. [More...](classjuce_1_1GenericScopedTryLock.html#details) |
| class | [ScopedReadLock](classjuce_1_1ScopedReadLock.html) |
|  | Automatically locks and unlocks a [ReadWriteLock](classjuce_1_1ReadWriteLock.html "A critical section that allows multiple simultaneous readers.") object. [More...](classjuce_1_1ScopedReadLock.html#details) |
| class | [ScopedTryReadLock](classjuce_1_1ScopedTryReadLock.html) |
|  | Automatically locks and unlocks a [ReadWriteLock](classjuce_1_1ReadWriteLock.html "A critical section that allows multiple simultaneous readers.") object. [More...](classjuce_1_1ScopedTryReadLock.html#details) |
| class | [ScopedWriteLock](classjuce_1_1ScopedWriteLock.html) |
|  | Automatically locks and unlocks a [ReadWriteLock](classjuce_1_1ReadWriteLock.html "A critical section that allows multiple simultaneous readers.") object. [More...](classjuce_1_1ScopedWriteLock.html#details) |
| class | [ScopedTryWriteLock](classjuce_1_1ScopedTryWriteLock.html) |
|  | Automatically locks and unlocks a [ReadWriteLock](classjuce_1_1ReadWriteLock.html "A critical section that allows multiple simultaneous readers.") object. [More...](classjuce_1_1ScopedTryWriteLock.html#details) |
| class | [SpinLock](classjuce_1_1SpinLock.html) |
|  | A simple spin-lock class that can be used as a simple, low-overhead mutex for uncontended situations. [More...](classjuce_1_1SpinLock.html#details) |
| class | [Thread](classjuce_1_1Thread.html) |
|  | Encapsulates a thread. [More...](classjuce_1_1Thread.html#details) |
| class | [ThreadLocalValue](classjuce_1_1ThreadLocalValue.html) |
|  | Provides cross-platform support for thread-local objects. [More...](classjuce_1_1ThreadLocalValue.html#details) |
| class | [ThreadPoolJob](classjuce_1_1ThreadPoolJob.html) |
|  | A task that is executed by a [ThreadPool](classjuce_1_1ThreadPool.html "A set of threads that will run a list of jobs.") object. [More...](classjuce_1_1ThreadPoolJob.html#details) |
| struct | [ThreadPoolOptions](structjuce_1_1ThreadPoolOptions.html) |
|  | A set of threads that will run a list of jobs. [More...](structjuce_1_1ThreadPoolOptions.html#details) |
| class | [ThreadPool](classjuce_1_1ThreadPool.html) |
|  | A set of threads that will run a list of jobs. [More...](classjuce_1_1ThreadPool.html#details) |
| class | [TimeSliceClient](classjuce_1_1TimeSliceClient.html) |
|  | Used by the [TimeSliceThread](classjuce_1_1TimeSliceThread.html "A thread that keeps a list of clients, and calls each one in turn, giving them all a chance to run so...") class. [More...](classjuce_1_1TimeSliceClient.html#details) |
| class | [TimeSliceThread](classjuce_1_1TimeSliceThread.html) |
|  | A thread that keeps a list of clients, and calls each one in turn, giving them all a chance to run some sort of short task. [More...](classjuce_1_1TimeSliceThread.html#details) |
| class | [WaitableEvent](classjuce_1_1WaitableEvent.html) |
|  | Allows threads to wait for events triggered by other threads. [More...](classjuce_1_1WaitableEvent.html#details) |
| class | [PerformanceCounter](classjuce_1_1PerformanceCounter.html) |
|  | A timer for measuring performance of code and dumping the results to a file. [More...](classjuce_1_1PerformanceCounter.html#details) |
| class | [ScopedTimeMeasurement](classjuce_1_1ScopedTimeMeasurement.html) |
|  | Simple RAII class for measuring the time spent in a scope. [More...](classjuce_1_1ScopedTimeMeasurement.html#details) |
| class | [RelativeTime](classjuce_1_1RelativeTime.html) |
|  | A relative measure of time. [More...](classjuce_1_1RelativeTime.html#details) |
| class | [Time](classjuce_1_1Time.html) |
|  | Holds an absolute date and time. [More...](classjuce_1_1Time.html#details) |
| class | [UnitTest](classjuce_1_1UnitTest.html) |
|  | This is a base class for classes that perform a unit test. [More...](classjuce_1_1UnitTest.html#details) |
| class | [UnitTestRunner](classjuce_1_1UnitTestRunner.html) |
|  | Runs a set of unit tests. [More...](classjuce_1_1UnitTestRunner.html#details) |
| class | [XmlDocument](classjuce_1_1XmlDocument.html) |
|  | Parses a text-based XML document and creates an [XmlElement](classjuce_1_1XmlElement.html "Used to build a tree of elements representing an XML document.") object from it. [More...](classjuce_1_1XmlDocument.html#details) |
| struct | [XmlAttribute](structjuce_1_1XmlAttribute.html) |
|  | A name-value pair representing an attribute of an XML tag. [More...](structjuce_1_1XmlAttribute.html#details) |
| class | [XmlElement](classjuce_1_1XmlElement.html) |
|  | Used to build a tree of elements representing an XML document. [More...](classjuce_1_1XmlElement.html#details) |
| class | [GZIPCompressorOutputStream](classjuce_1_1GZIPCompressorOutputStream.html) |
|  | A stream which uses zlib to compress the data written into it. [More...](classjuce_1_1GZIPCompressorOutputStream.html#details) |
| class | [GZIPDecompressorInputStream](classjuce_1_1GZIPDecompressorInputStream.html) |
|  | This stream will decompress a source-stream using zlib. [More...](classjuce_1_1GZIPDecompressorInputStream.html#details) |
| class | [ZipFile](classjuce_1_1ZipFile.html) |
|  | Decodes a ZIP file from a stream. [More...](classjuce_1_1ZipFile.html#details) |
| class | [BlowFish](classjuce_1_1BlowFish.html) |
|  | [BlowFish](classjuce_1_1BlowFish.html "BlowFish encryption class.") encryption class. [More...](classjuce_1_1BlowFish.html#details) |
| class | [Primes](classjuce_1_1Primes.html) |
|  | Prime number creation class. [More...](classjuce_1_1Primes.html#details) |
| class | [RSAKey](classjuce_1_1RSAKey.html) |
|  | RSA public/private key-pair encryption class. [More...](classjuce_1_1RSAKey.html#details) |
| class | [MD5](classjuce_1_1MD5.html) |
|  | [MD5](classjuce_1_1MD5.html "MD5 checksum class.") checksum class. [More...](classjuce_1_1MD5.html#details) |
| class | [SHA256](classjuce_1_1SHA256.html) |
|  | SHA-256 secure hash generator. [More...](classjuce_1_1SHA256.html#details) |
| class | [Whirlpool](classjuce_1_1Whirlpool.html) |
|  | [Whirlpool](classjuce_1_1Whirlpool.html "Whirlpool hash class.") hash class. [More...](classjuce_1_1Whirlpool.html#details) |
| class | [ApplicationProperties](classjuce_1_1ApplicationProperties.html) |
|  | Manages a collection of properties. [More...](classjuce_1_1ApplicationProperties.html#details) |
| class | [PropertiesFile](classjuce_1_1PropertiesFile.html) |
|  | Wrapper on a file that stores a list of key/value data pairs. [More...](classjuce_1_1PropertiesFile.html#details) |
| class | [UndoableAction](classjuce_1_1UndoableAction.html) |
|  | Used by the [UndoManager](classjuce_1_1UndoManager.html "Manages a list of undo/redo commands.") class to store an action which can be done and undone. [More...](classjuce_1_1UndoableAction.html#details) |
| class | [UndoManager](classjuce_1_1UndoManager.html) |
|  | Manages a list of undo/redo commands. [More...](classjuce_1_1UndoManager.html#details) |
| class | [CachedValue](classjuce_1_1CachedValue.html) |
|  | This class acts as a typed wrapper around a property inside a [ValueTree](classjuce_1_1ValueTree.html "A powerful tree structure that can be used to hold free-form data, and which can handle its own undo ..."). [More...](classjuce_1_1CachedValue.html#details) |
| class | [Value](classjuce_1_1Value.html) |
|  | Represents a shared variant value. [More...](classjuce_1_1Value.html#details) |
| class | [ValueTree](classjuce_1_1ValueTree.html) |
|  | A powerful tree structure that can be used to hold free-form data, and which can handle its own undo and redo behaviour. [More...](classjuce_1_1ValueTree.html#details) |
| class | [ValueTreePropertyWithDefault](classjuce_1_1ValueTreePropertyWithDefault.html) |
|  | This class acts as a wrapper around a property inside a [ValueTree](classjuce_1_1ValueTree.html "A powerful tree structure that can be used to hold free-form data, and which can handle its own undo ..."). [More...](classjuce_1_1ValueTreePropertyWithDefault.html#details) |
| class | [ValueTreeSynchroniser](classjuce_1_1ValueTreeSynchroniser.html) |
|  | This class can be used to watch for all changes to the state of a [ValueTree](classjuce_1_1ValueTree.html "A powerful tree structure that can be used to hold free-form data, and which can handle its own undo ..."), and to convert them to a transmittable binary encoding. [More...](classjuce_1_1ValueTreeSynchroniser.html#details) |
| class | [ActionBroadcaster](classjuce_1_1ActionBroadcaster.html) |
|  | Manages a list of ActionListeners, and can send them messages. [More...](classjuce_1_1ActionBroadcaster.html#details) |
| class | [ActionListener](classjuce_1_1ActionListener.html) |
|  | Interface class for delivery of events that are sent by an [ActionBroadcaster](classjuce_1_1ActionBroadcaster.html "Manages a list of ActionListeners, and can send them messages."). [More...](classjuce_1_1ActionListener.html#details) |
| class | [AsyncUpdater](classjuce_1_1AsyncUpdater.html) |
|  | Has a callback method that is triggered asynchronously. [More...](classjuce_1_1AsyncUpdater.html#details) |
| class | [ChangeBroadcaster](classjuce_1_1ChangeBroadcaster.html) |
|  | Holds a list of ChangeListeners, and sends messages to them when instructed. [More...](classjuce_1_1ChangeBroadcaster.html#details) |
| class | [ChangeListener](classjuce_1_1ChangeListener.html) |
|  | Receives change event callbacks that are sent out by a [ChangeBroadcaster](classjuce_1_1ChangeBroadcaster.html "Holds a list of ChangeListeners, and sends messages to them when instructed."). [More...](classjuce_1_1ChangeListener.html#details) |
| class | [LockingAsyncUpdater](classjuce_1_1LockingAsyncUpdater.html) |
|  | A bit like an [AsyncUpdater](classjuce_1_1AsyncUpdater.html "Has a callback method that is triggered asynchronously."), but guarantees that after [cancelPendingUpdate()](classjuce_1_1LockingAsyncUpdater.html#a37cff0d93dbe2963bb4a220d3b00b811 "This will stop any pending updates from happening.") returns, the async function will never be called until [triggerAsyncUpdate()](classjuce_1_1LockingAsyncUpdater.html#a13e39a6b0df53ea31f8e5ad4407e8cae "Causes the callback to be triggered at a later time.") is called again. [More...](classjuce_1_1LockingAsyncUpdater.html#details) |
| class | [ChildProcessManager](classjuce_1_1ChildProcessManager.html) |
|  | Manages a set of ChildProcesses and periodically checks their return value. [More...](classjuce_1_1ChildProcessManager.html#details) |
| class | [ChildProcessWorker](classjuce_1_1ChildProcessWorker.html) |
|  | Acts as the worker end of a coordinator/worker pair of connected processes. [More...](classjuce_1_1ChildProcessWorker.html#details) |
| class | [ChildProcessCoordinator](classjuce_1_1ChildProcessCoordinator.html) |
|  | Acts as the coordinator in a coordinator/worker pair of connected processes. [More...](classjuce_1_1ChildProcessCoordinator.html#details) |
| class | [InterprocessConnection](classjuce_1_1InterprocessConnection.html) |
|  | Manages a simple two-way messaging connection to another process, using either a socket or a named pipe as the transport medium. [More...](classjuce_1_1InterprocessConnection.html#details) |
| class | [InterprocessConnectionServer](classjuce_1_1InterprocessConnectionServer.html) |
|  | An object that waits for client sockets to connect to a port on this host, and creates [InterprocessConnection](classjuce_1_1InterprocessConnection.html "Manages a simple two-way messaging connection to another process, using either a socket or a named pi...") objects for each one. [More...](classjuce_1_1InterprocessConnectionServer.html#details) |
| struct | [NetworkServiceDiscovery](structjuce_1_1NetworkServiceDiscovery.html) |
|  | Contains classes that implement a simple protocol for broadcasting the availability and location of a discoverable service on the local network, and for maintaining a list of known services. [More...](structjuce_1_1NetworkServiceDiscovery.html#details) |
| class | [JUCEApplicationBase](classjuce_1_1JUCEApplicationBase.html) |
|  | Abstract base class for application classes. [More...](classjuce_1_1JUCEApplicationBase.html#details) |
| class | [CallbackMessage](classjuce_1_1CallbackMessage.html) |
|  | A message that invokes a callback method when it gets delivered. [More...](classjuce_1_1CallbackMessage.html#details) |
| class | [DeletedAtShutdown](classjuce_1_1DeletedAtShutdown.html) |
|  | Classes derived from this will be automatically deleted when the application exits. [More...](classjuce_1_1DeletedAtShutdown.html#details) |
| class | [ScopedJuceInitialiser\_GUI](classjuce_1_1ScopedJuceInitialiser__GUI.html) |
|  | A utility object that helps you initialise and shutdown JUCE correctly using an RAII pattern. [More...](classjuce_1_1ScopedJuceInitialiser__GUI.html#details) |
| class | [Message](classjuce_1_1Message.html) |
|  | The base class for objects that can be sent to a [MessageListener](classjuce_1_1MessageListener.html "MessageListener subclasses can post and receive Message objects."). [More...](classjuce_1_1Message.html#details) |
| class | [MessageListener](classjuce_1_1MessageListener.html) |
|  | [MessageListener](classjuce_1_1MessageListener.html "MessageListener subclasses can post and receive Message objects.") subclasses can post and receive [Message](classjuce_1_1Message.html "The base class for objects that can be sent to a MessageListener.") objects. [More...](classjuce_1_1MessageListener.html#details) |
| class | [MessageManager](classjuce_1_1MessageManager.html) |
|  | This class is in charge of the application's event-dispatch loop. [More...](classjuce_1_1MessageManager.html#details) |
| class | [MessageManagerLock](classjuce_1_1MessageManagerLock.html) |
|  | Used to make sure that the calling thread has exclusive access to the message loop. [More...](classjuce_1_1MessageManagerLock.html#details) |
| class | [MountedVolumeListChangeDetector](classjuce_1_1MountedVolumeListChangeDetector.html) |
|  | An instance of this class will provide callbacks when drives are mounted or unmounted on the system. [More...](classjuce_1_1MountedVolumeListChangeDetector.html#details) |
| class | [MultiTimer](classjuce_1_1MultiTimer.html) |
|  | A type of timer class that can run multiple timers with different frequencies, all of which share a single callback. [More...](classjuce_1_1MultiTimer.html#details) |
| class | [TimedCallback](classjuce_1_1TimedCallback.html) |
|  | Utility class wrapping a single non-null callback called by a [Timer](classjuce_1_1Timer.html "Makes repeated callbacks to a virtual method at a specified time interval."). [More...](classjuce_1_1TimedCallback.html#details) |
| class | [Timer](classjuce_1_1Timer.html) |
|  | Makes repeated callbacks to a virtual method at a specified time interval. [More...](classjuce_1_1Timer.html#details) |
| class | [Colour](classjuce_1_1Colour.html) |
|  | Represents a colour, also including a transparency value. [More...](classjuce_1_1Colour.html#details) |
| class | [ColourGradient](classjuce_1_1ColourGradient.html) |
|  | Describes the layout and colours that should be used to paint a colour gradient. [More...](classjuce_1_1ColourGradient.html#details) |
| class | [FillType](classjuce_1_1FillType.html) |
|  | Represents a colour or fill pattern to use for rendering paths. [More...](classjuce_1_1FillType.html#details) |
| class | [PixelARGB](classjuce_1_1PixelARGB.html) |
|  | Represents a 32-bit INTERNAL pixel with premultiplied alpha, and can perform compositing operations with it. [More...](classjuce_1_1PixelARGB.html#details) |
| class | [PixelRGB](classjuce_1_1PixelRGB.html) |
|  | Represents a 24-bit RGB pixel, and can perform compositing operations on it. [More...](classjuce_1_1PixelRGB.html#details) |
| class | [PixelAlpha](classjuce_1_1PixelAlpha.html) |
|  | Represents an 8-bit single-channel pixel, and can perform compositing operations on it. [More...](classjuce_1_1PixelAlpha.html#details) |
| class | [Graphics](classjuce_1_1Graphics.html) |
|  | A graphics context, used for drawing a component or image. [More...](classjuce_1_1Graphics.html#details) |
| class | [LowLevelGraphicsContext](classjuce_1_1LowLevelGraphicsContext.html) |
|  | Interface class for graphics context objects, used internally by the [Graphics](classjuce_1_1Graphics.html "A graphics context, used for drawing a component or image.") class. [More...](classjuce_1_1LowLevelGraphicsContext.html#details) |
| class | [LowLevelGraphicsSoftwareRenderer](classjuce_1_1LowLevelGraphicsSoftwareRenderer.html) |
|  | A lowest-common-denominator implementation of [LowLevelGraphicsContext](classjuce_1_1LowLevelGraphicsContext.html "Interface class for graphics context objects, used internally by the Graphics class.") that does all its rendering in memory. [More...](classjuce_1_1LowLevelGraphicsSoftwareRenderer.html#details) |
| struct | [DropShadow](structjuce_1_1DropShadow.html) |
|  | Defines a drop-shadow effect. [More...](structjuce_1_1DropShadow.html#details) |
| class | [DropShadowEffect](classjuce_1_1DropShadowEffect.html) |
|  | An effect filter that adds a drop-shadow behind the image's content. [More...](classjuce_1_1DropShadowEffect.html#details) |
| class | [GlowEffect](classjuce_1_1GlowEffect.html) |
|  | A component effect that adds a coloured blur around the component's contents. [More...](classjuce_1_1GlowEffect.html#details) |
| class | [ImageEffectFilter](classjuce_1_1ImageEffectFilter.html) |
|  | A graphical effect filter that can be applied to components. [More...](classjuce_1_1ImageEffectFilter.html#details) |
| class | [AttributedString](classjuce_1_1AttributedString.html) |
|  | A text string with a set of colour/font settings that are associated with sub-ranges of the text. [More...](classjuce_1_1AttributedString.html#details) |
| class | [Font](classjuce_1_1Font.html) |
|  | Represents a particular font, including its size, style, etc. [More...](classjuce_1_1Font.html#details) |
| class | [FontFeatureTag](classjuce_1_1FontFeatureTag.html) |
|  | Represents a single OpenType font feature. [More...](classjuce_1_1FontFeatureTag.html#details) |
| class | [FontFeatureSetting](classjuce_1_1FontFeatureSetting.html) |
|  | Represents a single OpenType font feature setting. [More...](classjuce_1_1FontFeatureSetting.html#details) |
| class | [FontOptions](classjuce_1_1FontOptions.html) |
|  | Options that describe a particular font. [More...](classjuce_1_1FontOptions.html#details) |
| class | [PositionedGlyph](classjuce_1_1PositionedGlyph.html) |
|  | A glyph from a particular font, with a particular size, style, typeface and position. [More...](classjuce_1_1PositionedGlyph.html#details) |
| class | [GlyphArrangement](classjuce_1_1GlyphArrangement.html) |
|  | A set of glyphs, each with a position. [More...](classjuce_1_1GlyphArrangement.html#details) |
| class | [GlyphArrangementOptions](classjuce_1_1GlyphArrangementOptions.html) |
|  | Options that can be used to affect the layout produced by [GlyphArrangement::addFittedText](classjuce_1_1GlyphArrangement.html#a62c012b701c13278be697cd8c836f3d7 "Tries to fit some text within a given space."). [More...](classjuce_1_1GlyphArrangementOptions.html#details) |
| class | [TextLayout](classjuce_1_1TextLayout.html) |
|  | A Pre-formatted piece of text, which may contain multiple fonts and colours. [More...](classjuce_1_1TextLayout.html#details) |
| struct | [ColourLayer](structjuce_1_1ColourLayer.html) |
|  | A single path-based layer of a colour glyph. [More...](structjuce_1_1ColourLayer.html#details) |
| struct | [ImageLayer](structjuce_1_1ImageLayer.html) |
|  | A bitmap representing (part of) a glyph, most commonly used to represent colour emoji glyphs. [More...](structjuce_1_1ImageLayer.html#details) |
| struct | [GlyphLayer](structjuce_1_1GlyphLayer.html) |
|  | A single layer that makes up part of a glyph image. [More...](structjuce_1_1GlyphLayer.html#details) |
| struct | [TypefaceMetrics](structjuce_1_1TypefaceMetrics.html) |
|  | [Font](classjuce_1_1Font.html "Represents a particular font, including its size, style, etc.") metrics using JUCE conventions. [More...](structjuce_1_1TypefaceMetrics.html#details) |
| class | [Typeface](classjuce_1_1Typeface.html) |
|  | A typeface represents a size-independent font. [More...](classjuce_1_1Typeface.html#details) |
| class | [AffineTransform](classjuce_1_1AffineTransform.html) |
|  | Represents a 2D affine-transformation matrix. [More...](classjuce_1_1AffineTransform.html#details) |
| class | [BorderSize](classjuce_1_1BorderSize.html) |
|  | Specifies a set of gaps to be left around the sides of a rectangle. [More...](classjuce_1_1BorderSize.html#details) |
| class | [EdgeTable](classjuce_1_1EdgeTable.html) |
|  | A table of horizontal scan-line segments - used for rasterising Paths. [More...](classjuce_1_1EdgeTable.html#details) |
| class | [Line](classjuce_1_1Line.html) |
|  | Represents a line. [More...](classjuce_1_1Line.html#details) |
| class | [Parallelogram](classjuce_1_1Parallelogram.html) |
|  | Represents a parallelogram that is defined by 3 points. [More...](classjuce_1_1Parallelogram.html#details) |
| class | [Path](classjuce_1_1Path.html) |
|  | A path is a sequence of lines and curves that may either form a closed shape or be open-ended. [More...](classjuce_1_1Path.html#details) |
| class | [PathFlatteningIterator](classjuce_1_1PathFlatteningIterator.html) |
|  | Flattens a [Path](classjuce_1_1Path.html "A path is a sequence of lines and curves that may either form a closed shape or be open-ended.") object into a series of straight-line sections. [More...](classjuce_1_1PathFlatteningIterator.html#details) |
| class | [PathStrokeType](classjuce_1_1PathStrokeType.html) |
|  | Describes a type of stroke used to render a solid outline along a path. [More...](classjuce_1_1PathStrokeType.html#details) |
| class | [Point](classjuce_1_1Point.html) |
|  | A pair of (x, y) coordinates. [More...](classjuce_1_1Point.html#details) |
| class | [Rectangle](classjuce_1_1Rectangle.html) |
|  | Manages a rectangle and allows geometric operations to be performed on it. [More...](classjuce_1_1Rectangle.html#details) |
| class | [RectangleList](classjuce_1_1RectangleList.html) |
|  | Maintains a set of rectangles as a complex region. [More...](classjuce_1_1RectangleList.html#details) |
| class | [Image](classjuce_1_1Image.html) |
|  | Holds a fixed-size bitmap. [More...](classjuce_1_1Image.html#details) |
| class | [ImagePixelDataBackupExtensions](classjuce_1_1ImagePixelDataBackupExtensions.html) |
|  | The methods on this interface allow clients of [ImagePixelData](classjuce_1_1ImagePixelData.html "This is a base class for holding image data in implementation-specific ways.") to query and control the automatic-backup process from graphics memory to main memory, if this mechanism is relevant and supported. [More...](classjuce_1_1ImagePixelDataBackupExtensions.html#details) |
| class | [ImagePixelData](classjuce_1_1ImagePixelData.html) |
|  | This is a base class for holding image data in implementation-specific ways. [More...](classjuce_1_1ImagePixelData.html#details) |
| class | [ImageType](classjuce_1_1ImageType.html) |
|  | This base class is for handlers that control a type of image manipulation format, e.g. [More...](classjuce_1_1ImageType.html#details) |
| class | [SoftwareImageType](classjuce_1_1SoftwareImageType.html) |
|  | An image storage type which holds the pixels in-memory as a simple block of values. [More...](classjuce_1_1SoftwareImageType.html#details) |
| class | [NativeImageType](classjuce_1_1NativeImageType.html) |
|  | An image storage type which holds the pixels using whatever is the default storage format on the current platform. [More...](classjuce_1_1NativeImageType.html#details) |
| class | [ImageCache](classjuce_1_1ImageCache.html) |
|  | A global cache of images that have been loaded from files or memory. [More...](classjuce_1_1ImageCache.html#details) |
| class | [ImageConvolutionKernel](classjuce_1_1ImageConvolutionKernel.html) |
|  | Represents a filter kernel to use in convoluting an image. [More...](classjuce_1_1ImageConvolutionKernel.html#details) |
| class | [ImageFileFormat](classjuce_1_1ImageFileFormat.html) |
|  | Base-class for codecs that can read and write image file formats such as PNG, JPEG, etc. [More...](classjuce_1_1ImageFileFormat.html#details) |
| class | [PNGImageFormat](classjuce_1_1PNGImageFormat.html) |
|  | A subclass of [ImageFileFormat](classjuce_1_1ImageFileFormat.html "Base-class for codecs that can read and write image file formats such as PNG, JPEG,...") for reading and writing PNG files. [More...](classjuce_1_1PNGImageFormat.html#details) |
| class | [JPEGImageFormat](classjuce_1_1JPEGImageFormat.html) |
|  | A subclass of [ImageFileFormat](classjuce_1_1ImageFileFormat.html "Base-class for codecs that can read and write image file formats such as PNG, JPEG,...") for reading and writing JPEG files. [More...](classjuce_1_1JPEGImageFormat.html#details) |
| class | [GIFImageFormat](classjuce_1_1GIFImageFormat.html) |
|  | A subclass of [ImageFileFormat](classjuce_1_1ImageFileFormat.html "Base-class for codecs that can read and write image file formats such as PNG, JPEG,...") for reading GIF files. [More...](classjuce_1_1GIFImageFormat.html#details) |
| class | [ImagePixelDataNativeExtensions](classjuce_1_1ImagePixelDataNativeExtensions.html) |
| class | [ScaledImage](classjuce_1_1ScaledImage.html) |
|  | An image that will be resampled before it is drawn. [More...](classjuce_1_1ScaledImage.html#details) |
| class | [Justification](classjuce_1_1Justification.html) |
|  | Represents a type of justification to be used when positioning graphical items. [More...](classjuce_1_1Justification.html#details) |
| class | [RectanglePlacement](classjuce_1_1RectanglePlacement.html) |
|  | Defines the method used to position some kind of rectangular object within a rectangular viewport. [More...](classjuce_1_1RectanglePlacement.html#details) |
| class | [AccessibilityActions](classjuce_1_1AccessibilityActions.html) |
|  | A simple wrapper for building a collection of supported accessibility actions and corresponding callbacks for a UI element. [More...](classjuce_1_1AccessibilityActions.html#details) |
| class | [AccessibilityCellInterface](classjuce_1_1AccessibilityCellInterface.html) |
|  | An abstract interface which represents a UI element that supports a cell interface. [More...](classjuce_1_1AccessibilityCellInterface.html#details) |
| class | [AccessibilityTableInterface](classjuce_1_1AccessibilityTableInterface.html) |
|  | An abstract interface which represents a UI element that supports a table interface. [More...](classjuce_1_1AccessibilityTableInterface.html#details) |
| class | [AccessibilityTextInterface](classjuce_1_1AccessibilityTextInterface.html) |
|  | An abstract interface which represents a UI element that supports a text interface. [More...](classjuce_1_1AccessibilityTextInterface.html#details) |
| class | [AccessibilityValueInterface](classjuce_1_1AccessibilityValueInterface.html) |
|  | An abstract interface representing the value of an accessibility element. [More...](classjuce_1_1AccessibilityValueInterface.html#details) |
| class | [AccessibilityTextValueInterface](classjuce_1_1AccessibilityTextValueInterface.html) |
|  | A value interface that represents a text value. [More...](classjuce_1_1AccessibilityTextValueInterface.html#details) |
| class | [AccessibilityNumericValueInterface](classjuce_1_1AccessibilityNumericValueInterface.html) |
|  | A value interface that represents a non-ranged numeric value. [More...](classjuce_1_1AccessibilityNumericValueInterface.html#details) |
| class | [AccessibilityRangedNumericValueInterface](classjuce_1_1AccessibilityRangedNumericValueInterface.html) |
|  | A value interface that represents a ranged numeric value. [More...](classjuce_1_1AccessibilityRangedNumericValueInterface.html#details) |
| class | [AccessibilityHandler](classjuce_1_1AccessibilityHandler.html) |
|  | Base class for accessible Components. [More...](classjuce_1_1AccessibilityHandler.html#details) |
| class | [AccessibleState](classjuce_1_1AccessibleState.html) |
|  | Represents the state of an accessible UI element. [More...](classjuce_1_1AccessibleState.html#details) |
| class | [JUCEApplication](classjuce_1_1JUCEApplication.html) |
|  | An instance of this class is used to specify initialisation and shutdown code for the application. [More...](classjuce_1_1JUCEApplication.html#details) |
| class | [ArrowButton](classjuce_1_1ArrowButton.html) |
|  | A button with an arrow in it. [More...](classjuce_1_1ArrowButton.html#details) |
| class | [Button](classjuce_1_1Button.html) |
|  | A base class for buttons. [More...](classjuce_1_1Button.html#details) |
| class | [DrawableButton](classjuce_1_1DrawableButton.html) |
|  | A button that displays a [Drawable](classjuce_1_1Drawable.html "The base class for objects which can draw themselves, e.g."). [More...](classjuce_1_1DrawableButton.html#details) |
| class | [HyperlinkButton](classjuce_1_1HyperlinkButton.html) |
|  | A button showing an underlined weblink, that will launch the link when it's clicked. [More...](classjuce_1_1HyperlinkButton.html#details) |
| class | [ImageButton](classjuce_1_1ImageButton.html) |
|  | As the title suggests, this is a button containing an image. [More...](classjuce_1_1ImageButton.html#details) |
| class | [ShapeButton](classjuce_1_1ShapeButton.html) |
|  | A button that contains a filled shape. [More...](classjuce_1_1ShapeButton.html#details) |
| class | [TextButton](classjuce_1_1TextButton.html) |
|  | A button that uses the standard lozenge-shaped background with a line of text on it. [More...](classjuce_1_1TextButton.html#details) |
| class | [ToggleButton](classjuce_1_1ToggleButton.html) |
|  | A button that can be toggled on/off. [More...](classjuce_1_1ToggleButton.html#details) |
| class | [ToolbarButton](classjuce_1_1ToolbarButton.html) |
|  | A type of button designed to go on a toolbar. [More...](classjuce_1_1ToolbarButton.html#details) |
| struct | [ApplicationCommandInfo](structjuce_1_1ApplicationCommandInfo.html) |
|  | Holds information describing an application command. [More...](structjuce_1_1ApplicationCommandInfo.html#details) |
| class | [ApplicationCommandManager](classjuce_1_1ApplicationCommandManager.html) |
|  | One of these objects holds a list of all the commands your app can perform, and despatches these commands when needed. [More...](classjuce_1_1ApplicationCommandManager.html#details) |
| class | [ApplicationCommandManagerListener](classjuce_1_1ApplicationCommandManagerListener.html) |
|  | A listener that receives callbacks from an [ApplicationCommandManager](classjuce_1_1ApplicationCommandManager.html "One of these objects holds a list of all the commands your app can perform, and despatches these comm...") when commands are invoked or the command list is changed. [More...](classjuce_1_1ApplicationCommandManagerListener.html#details) |
| class | [ApplicationCommandTarget](classjuce_1_1ApplicationCommandTarget.html) |
|  | A command target publishes a list of command IDs that it can perform. [More...](classjuce_1_1ApplicationCommandTarget.html#details) |
| class | [KeyPressMappingSet](classjuce_1_1KeyPressMappingSet.html) |
|  | Manages and edits a list of keypresses, which it uses to invoke the appropriate command in an [ApplicationCommandManager](classjuce_1_1ApplicationCommandManager.html "One of these objects holds a list of all the commands your app can perform, and despatches these comm..."). [More...](classjuce_1_1KeyPressMappingSet.html#details) |
| class | [CachedComponentImage](classjuce_1_1CachedComponentImage.html) |
|  | Base class used internally for structures that can store cached images of component state. [More...](classjuce_1_1CachedComponentImage.html#details) |
| class | [Component](classjuce_1_1Component.html) |
|  | The base class for all JUCE user-interface objects. [More...](classjuce_1_1Component.html#details) |
| class | [ComponentListener](classjuce_1_1ComponentListener.html) |
|  | Gets informed about changes to a component's hierarchy or position. [More...](classjuce_1_1ComponentListener.html#details) |
| class | [ComponentTraverser](classjuce_1_1ComponentTraverser.html) |
|  | Base class for traversing components. [More...](classjuce_1_1ComponentTraverser.html#details) |
| class | [FocusTraverser](classjuce_1_1FocusTraverser.html) |
|  | Controls the order in which focus moves between components. [More...](classjuce_1_1FocusTraverser.html#details) |
| class | [ModalComponentManager](classjuce_1_1ModalComponentManager.html) |
|  | Manages the system's stack of modal components. [More...](classjuce_1_1ModalComponentManager.html#details) |
| class | [ModalCallbackFunction](classjuce_1_1ModalCallbackFunction.html) |
|  | This class provides some handy utility methods for creating [ModalComponentManager::Callback](classjuce_1_1ModalComponentManager_1_1Callback.html "Receives callbacks when a modal component is dismissed.") objects that will invoke a static function with some parameters when a modal component is dismissed. [More...](classjuce_1_1ModalCallbackFunction.html#details) |
| class | [FocusChangeListener](classjuce_1_1FocusChangeListener.html) |
|  | Classes can implement this interface and register themselves with the [Desktop](classjuce_1_1Desktop.html "Describes and controls aspects of the computer's desktop.") class to receive callbacks when the currently focused component changes. [More...](classjuce_1_1FocusChangeListener.html#details) |
| class | [DarkModeSettingListener](classjuce_1_1DarkModeSettingListener.html) |
|  | Classes can implement this interface and register themselves with the [Desktop](classjuce_1_1Desktop.html "Describes and controls aspects of the computer's desktop.") class to receive callbacks when the operating system dark mode setting changes. [More...](classjuce_1_1DarkModeSettingListener.html#details) |
| class | [Desktop](classjuce_1_1Desktop.html) |
|  | Describes and controls aspects of the computer's desktop. [More...](classjuce_1_1Desktop.html#details) |
| class | [Displays](classjuce_1_1Displays.html) |
|  | Manages details about connected display devices. [More...](classjuce_1_1Displays.html#details) |
| class | [Drawable](classjuce_1_1Drawable.html) |
|  | The base class for objects which can draw themselves, e.g. [More...](classjuce_1_1Drawable.html#details) |
| class | [DrawableComposite](classjuce_1_1DrawableComposite.html) |
|  | A drawable object which acts as a container for a set of other Drawables. [More...](classjuce_1_1DrawableComposite.html#details) |
| class | [DrawableImage](classjuce_1_1DrawableImage.html) |
|  | A drawable object which is a bitmap image. [More...](classjuce_1_1DrawableImage.html#details) |
| class | [DrawablePath](classjuce_1_1DrawablePath.html) |
|  | A drawable object which renders a filled or outlined shape. [More...](classjuce_1_1DrawablePath.html#details) |
| class | [DrawableRectangle](classjuce_1_1DrawableRectangle.html) |
|  | A [Drawable](classjuce_1_1Drawable.html "The base class for objects which can draw themselves, e.g.") object which draws a rectangle. [More...](classjuce_1_1DrawableRectangle.html#details) |
| class | [DrawableShape](classjuce_1_1DrawableShape.html) |
|  | A base class implementing common functionality for [Drawable](classjuce_1_1Drawable.html "The base class for objects which can draw themselves, e.g.") classes which consist of some kind of filled and stroked outline. [More...](classjuce_1_1DrawableShape.html#details) |
| class | [DrawableText](classjuce_1_1DrawableText.html) |
|  | A drawable object which renders a line of text. [More...](classjuce_1_1DrawableText.html#details) |
| class | [ContentSharer](classjuce_1_1ContentSharer.html) |
|  | Functions that allow sharing content between apps and devices. [More...](classjuce_1_1ContentSharer.html#details) |
| class | [DirectoryContentsDisplayComponent](classjuce_1_1DirectoryContentsDisplayComponent.html) |
|  | A base class for components that display a list of the files in a directory. [More...](classjuce_1_1DirectoryContentsDisplayComponent.html#details) |
| class | [DirectoryContentsList](classjuce_1_1DirectoryContentsList.html) |
|  | A class to asynchronously scan for details about the files in a directory. [More...](classjuce_1_1DirectoryContentsList.html#details) |
| class | [FileBrowserComponent](classjuce_1_1FileBrowserComponent.html) |
|  | A component for browsing and selecting a file or directory to open or save. [More...](classjuce_1_1FileBrowserComponent.html#details) |
| class | [FileBrowserListener](classjuce_1_1FileBrowserListener.html) |
|  | A listener for user selection events in a file browser. [More...](classjuce_1_1FileBrowserListener.html#details) |
| class | [FileChooser](classjuce_1_1FileChooser.html) |
|  | Creates a dialog box to choose a file or directory to load or save. [More...](classjuce_1_1FileChooser.html#details) |
| class | [FileChooserDialogBox](classjuce_1_1FileChooserDialogBox.html) |
|  | A file open/save dialog box. [More...](classjuce_1_1FileChooserDialogBox.html#details) |
| class | [FileListComponent](classjuce_1_1FileListComponent.html) |
|  | A component that displays the files in a directory as a listbox. [More...](classjuce_1_1FileListComponent.html#details) |
| class | [FilenameComponentListener](classjuce_1_1FilenameComponentListener.html) |
|  | Listens for events happening to a [FilenameComponent](classjuce_1_1FilenameComponent.html "Shows a filename as an editable text box, with a 'browse' button and a drop-down list for recently se..."). [More...](classjuce_1_1FilenameComponentListener.html#details) |
| class | [FilenameComponent](classjuce_1_1FilenameComponent.html) |
|  | Shows a filename as an editable text box, with a 'browse' button and a drop-down list for recently selected files. [More...](classjuce_1_1FilenameComponent.html#details) |
| class | [FilePreviewComponent](classjuce_1_1FilePreviewComponent.html) |
|  | Base class for components that live inside a file chooser dialog box and show previews of the files that get selected. [More...](classjuce_1_1FilePreviewComponent.html#details) |
| class | [FileSearchPathListComponent](classjuce_1_1FileSearchPathListComponent.html) |
|  | Shows a set of file paths in a list, allowing them to be added, removed or re-ordered. [More...](classjuce_1_1FileSearchPathListComponent.html#details) |
| class | [FileTreeComponent](classjuce_1_1FileTreeComponent.html) |
|  | A component that displays the files in a directory as a treeview. [More...](classjuce_1_1FileTreeComponent.html#details) |
| class | [ImagePreviewComponent](classjuce_1_1ImagePreviewComponent.html) |
|  | A simple preview component that shows thumbnails of image files. [More...](classjuce_1_1ImagePreviewComponent.html#details) |
| class | [CaretComponent](classjuce_1_1CaretComponent.html) |
| class | [KeyboardFocusTraverser](classjuce_1_1KeyboardFocusTraverser.html) |
|  | Controls the order in which keyboard focus moves between components. [More...](classjuce_1_1KeyboardFocusTraverser.html#details) |
| class | [KeyListener](classjuce_1_1KeyListener.html) |
|  | Receives callbacks when keys are pressed. [More...](classjuce_1_1KeyListener.html#details) |
| class | [KeyPress](classjuce_1_1KeyPress.html) |
|  | Represents a key press, including any modifier keys that are needed. [More...](classjuce_1_1KeyPress.html#details) |
| class | [ModifierKeys](classjuce_1_1ModifierKeys.html) |
|  | Represents the state of the mouse buttons and modifier keys. [More...](classjuce_1_1ModifierKeys.html#details) |
| class | [SystemClipboard](classjuce_1_1SystemClipboard.html) |
|  | Handles reading/writing to the system's clipboard. [More...](classjuce_1_1SystemClipboard.html#details) |
| struct | [TextEditorKeyMapper](structjuce_1_1TextEditorKeyMapper.html) |
|  | This class is used to invoke a range of text-editor navigation methods on an object, based upon a keypress event. [More...](structjuce_1_1TextEditorKeyMapper.html#details) |
| class | [TextInputTarget](classjuce_1_1TextInputTarget.html) |
|  | An abstract base class which can be implemented by components that function as text editors. [More...](classjuce_1_1TextInputTarget.html#details) |
| class | [AnimatedPosition](classjuce_1_1AnimatedPosition.html) |
|  | Models a 1-dimensional position that can be dragged around by the user, and which will then continue moving with a customisable physics behaviour when released. [More...](classjuce_1_1AnimatedPosition.html#details) |
| class | [BorderedComponentBoundsConstrainer](classjuce_1_1BorderedComponentBoundsConstrainer.html) |
|  | A [ComponentBoundsConstrainer](classjuce_1_1ComponentBoundsConstrainer.html "A class that imposes restrictions on a Component's size or position.") that can be used to add a constant border onto another [ComponentBoundsConstrainer](classjuce_1_1ComponentBoundsConstrainer.html "A class that imposes restrictions on a Component's size or position."). [More...](classjuce_1_1BorderedComponentBoundsConstrainer.html#details) |
| class | [ComponentAnimator](classjuce_1_1ComponentAnimator.html) |
|  | This class has been superseded, it is now recommended you use the [Animator](classjuce_1_1Animator.html "Wrapper class for managing the lifetime of all the different animator kinds created through the build...") class in the juce\_animation module. [More...](classjuce_1_1ComponentAnimator.html#details) |
| class | [ComponentBoundsConstrainer](classjuce_1_1ComponentBoundsConstrainer.html) |
|  | A class that imposes restrictions on a [Component](classjuce_1_1Component.html "The base class for all JUCE user-interface objects.")'s size or position. [More...](classjuce_1_1ComponentBoundsConstrainer.html#details) |
| class | [ComponentBuilder](classjuce_1_1ComponentBuilder.html) |
|  | Loads and maintains a tree of Components from a [ValueTree](classjuce_1_1ValueTree.html "A powerful tree structure that can be used to hold free-form data, and which can handle its own undo ...") that represents them. [More...](classjuce_1_1ComponentBuilder.html#details) |
| class | [ComponentMovementWatcher](classjuce_1_1ComponentMovementWatcher.html) |
|  | An object that watches for any movement of a component or any of its parent components. [More...](classjuce_1_1ComponentMovementWatcher.html#details) |
| class | [ConcertinaPanel](classjuce_1_1ConcertinaPanel.html) |
|  | A panel which holds a vertical stack of components which can be expanded and contracted. [More...](classjuce_1_1ConcertinaPanel.html#details) |
| class | [FlexBox](classjuce_1_1FlexBox.html) |
|  | Represents a [FlexBox](classjuce_1_1FlexBox.html "Represents a FlexBox container, which contains and manages the layout of a set of FlexItem objects.") container, which contains and manages the layout of a set of [FlexItem](classjuce_1_1FlexItem.html "Describes the properties of an item inside a FlexBox container.") objects. [More...](classjuce_1_1FlexBox.html#details) |
| class | [FlexItem](classjuce_1_1FlexItem.html) |
|  | Describes the properties of an item inside a [FlexBox](classjuce_1_1FlexBox.html "Represents a FlexBox container, which contains and manages the layout of a set of FlexItem objects.") container. [More...](classjuce_1_1FlexItem.html#details) |
| class | [Grid](classjuce_1_1Grid.html) |
|  | Container that handles geometry for grid layouts (fixed columns and rows) using a set of declarative rules. [More...](classjuce_1_1Grid.html#details) |
| class | [GridItem](classjuce_1_1GridItem.html) |
|  | Defines an item in a [Grid](classjuce_1_1Grid.html "Container that handles geometry for grid layouts (fixed columns and rows) using a set of declarative ..."). [More...](classjuce_1_1GridItem.html#details) |
| class | [GroupComponent](classjuce_1_1GroupComponent.html) |
|  | A component that draws an outline around itself and has an optional title at the top, for drawing an outline around a group of controls. [More...](classjuce_1_1GroupComponent.html#details) |
| class | [MultiDocumentPanelWindow](classjuce_1_1MultiDocumentPanelWindow.html) |
|  | This is a derivative of [DocumentWindow](classjuce_1_1DocumentWindow.html "A resizable window with a title bar and maximise, minimise and close buttons.") that is used inside a [MultiDocumentPanel](classjuce_1_1MultiDocumentPanel.html "A component that contains a set of other components either in floating windows or tabs.") component. [More...](classjuce_1_1MultiDocumentPanelWindow.html#details) |
| class | [MultiDocumentPanel](classjuce_1_1MultiDocumentPanel.html) |
|  | A component that contains a set of other components either in floating windows or tabs. [More...](classjuce_1_1MultiDocumentPanel.html#details) |
| class | [ResizableBorderComponent](classjuce_1_1ResizableBorderComponent.html) |
|  | A component that resizes its parent component when dragged. [More...](classjuce_1_1ResizableBorderComponent.html#details) |
| class | [ResizableCornerComponent](classjuce_1_1ResizableCornerComponent.html) |
|  | A component that resizes a parent component when dragged. [More...](classjuce_1_1ResizableCornerComponent.html#details) |
| class | [ResizableEdgeComponent](classjuce_1_1ResizableEdgeComponent.html) |
|  | A component that resizes its parent component when dragged. [More...](classjuce_1_1ResizableEdgeComponent.html#details) |
| class | [ScrollBar](classjuce_1_1ScrollBar.html) |
|  | A scrollbar component. [More...](classjuce_1_1ScrollBar.html#details) |
| class | [SidePanel](classjuce_1_1SidePanel.html) |
|  | A component that is positioned on either the left- or right-hand side of its parent, containing a header and some content. [More...](classjuce_1_1SidePanel.html#details) |
| class | [StretchableLayoutManager](classjuce_1_1StretchableLayoutManager.html) |
|  | For laying out a set of components, where the components have preferred sizes and size limits, but where they are allowed to stretch to fill the available space. [More...](classjuce_1_1StretchableLayoutManager.html#details) |
| class | [StretchableLayoutResizerBar](classjuce_1_1StretchableLayoutResizerBar.html) |
|  | A component that acts as one of the vertical or horizontal bars you see being used to resize panels in a window. [More...](classjuce_1_1StretchableLayoutResizerBar.html#details) |
| class | [StretchableObjectResizer](classjuce_1_1StretchableObjectResizer.html) |
|  | A utility class for fitting a set of objects whose sizes can vary between a minimum and maximum size, into a space. [More...](classjuce_1_1StretchableObjectResizer.html#details) |
| class | [TabBarButton](classjuce_1_1TabBarButton.html) |
|  | In a [TabbedButtonBar](classjuce_1_1TabbedButtonBar.html "A vertical or horizontal bar containing tabs that you can select."), this component is used for each of the buttons. [More...](classjuce_1_1TabBarButton.html#details) |
| class | [TabbedButtonBar](classjuce_1_1TabbedButtonBar.html) |
|  | A vertical or horizontal bar containing tabs that you can select. [More...](classjuce_1_1TabbedButtonBar.html#details) |
| class | [TabbedComponent](classjuce_1_1TabbedComponent.html) |
|  | A component with a [TabbedButtonBar](classjuce_1_1TabbedButtonBar.html "A vertical or horizontal bar containing tabs that you can select.") along one of its sides. [More...](classjuce_1_1TabbedComponent.html#details) |
| class | [Viewport](classjuce_1_1Viewport.html) |
|  | A [Viewport](classjuce_1_1Viewport.html "A Viewport is used to contain a larger child component, and allows the child to be automatically scro...") is used to contain a larger child component, and allows the child to be automatically scrolled around. [More...](classjuce_1_1Viewport.html#details) |
| struct | [ExtraLookAndFeelBaseClasses](structjuce_1_1ExtraLookAndFeelBaseClasses.html) |
|  | This class is used to hold a few look and feel base classes which are associated with classes that may not be present because they're from modules other than juce\_gui\_basics. [More...](structjuce_1_1ExtraLookAndFeelBaseClasses.html#details) |
| class | [LookAndFeel](classjuce_1_1LookAndFeel.html) |
|  | [LookAndFeel](classjuce_1_1LookAndFeel.html "LookAndFeel objects define the appearance of all the JUCE widgets, and subclasses can be used to appl...") objects define the appearance of all the JUCE widgets, and subclasses can be used to apply different 'skins' to the application. [More...](classjuce_1_1LookAndFeel.html#details) |
| class | [LookAndFeel\_V1](classjuce_1_1LookAndFeel__V1.html) |
|  | The original JUCE look-and-feel, as used back from 2002 to about 2007ish. [More...](classjuce_1_1LookAndFeel__V1.html#details) |
| class | [LookAndFeel\_V2](classjuce_1_1LookAndFeel__V2.html) |
|  | This [LookAndFeel](classjuce_1_1LookAndFeel.html "LookAndFeel objects define the appearance of all the JUCE widgets, and subclasses can be used to appl...") subclass implements the juce style from around 2008-12. [More...](classjuce_1_1LookAndFeel__V2.html#details) |
| class | [LookAndFeel\_V3](classjuce_1_1LookAndFeel__V3.html) |
|  | The latest JUCE look-and-feel style, as introduced in 2013. [More...](classjuce_1_1LookAndFeel__V3.html#details) |
| class | [LookAndFeel\_V4](classjuce_1_1LookAndFeel__V4.html) |
|  | The latest JUCE look-and-feel style, as introduced in 2017. [More...](classjuce_1_1LookAndFeel__V4.html#details) |
| class | [BurgerMenuComponent](classjuce_1_1BurgerMenuComponent.html) |
|  | A component which lists all menu items and groups them into categories by their respective parent menus. [More...](classjuce_1_1BurgerMenuComponent.html#details) |
| class | [MenuBarComponent](classjuce_1_1MenuBarComponent.html) |
|  | A menu bar component. [More...](classjuce_1_1MenuBarComponent.html#details) |
| class | [MenuBarModel](classjuce_1_1MenuBarModel.html) |
|  | A class for controlling MenuBar components. [More...](classjuce_1_1MenuBarModel.html#details) |
| class | [PopupMenu](classjuce_1_1PopupMenu.html) |
|  | Creates and displays a popup-menu. [More...](classjuce_1_1PopupMenu.html#details) |
| class | [BubbleComponent](classjuce_1_1BubbleComponent.html) |
|  | A component for showing a message or other graphics inside a speech-bubble-shaped outline, pointing at a location on the screen. [More...](classjuce_1_1BubbleComponent.html#details) |
| class | [DropShadower](classjuce_1_1DropShadower.html) |
|  | Adds a drop-shadow to a component. [More...](classjuce_1_1DropShadower.html#details) |
| class | [FocusOutline](classjuce_1_1FocusOutline.html) |
|  | Adds a focus outline to a component. [More...](classjuce_1_1FocusOutline.html#details) |
| class | [ComponentDragger](classjuce_1_1ComponentDragger.html) |
|  | An object to take care of the logic for dragging components around with the mouse. [More...](classjuce_1_1ComponentDragger.html#details) |
| class | [DragAndDropContainer](classjuce_1_1DragAndDropContainer.html) |
|  | Enables drag-and-drop behaviour for a component and all its sub-components. [More...](classjuce_1_1DragAndDropContainer.html#details) |
| class | [DragAndDropTarget](classjuce_1_1DragAndDropTarget.html) |
|  | Components derived from this class can have things dropped onto them by a [DragAndDropContainer](classjuce_1_1DragAndDropContainer.html "Enables drag-and-drop behaviour for a component and all its sub-components."). [More...](classjuce_1_1DragAndDropTarget.html#details) |
| class | [FileDragAndDropTarget](classjuce_1_1FileDragAndDropTarget.html) |
|  | Components derived from this class can have files dropped onto them by an external application. [More...](classjuce_1_1FileDragAndDropTarget.html#details) |
| class | [LassoSource](classjuce_1_1LassoSource.html) |
|  | A class used by the [LassoComponent](classjuce_1_1LassoComponent.html "A component that acts as a rectangular selection region, which you drag with the mouse to select grou...") to manage the things that it selects. [More...](classjuce_1_1LassoSource.html#details) |
| class | [LassoComponent](classjuce_1_1LassoComponent.html) |
|  | A component that acts as a rectangular selection region, which you drag with the mouse to select groups of objects (in conjunction with a [SelectedItemSet](classjuce_1_1SelectedItemSet.html "Manages a list of selectable items.")). [More...](classjuce_1_1LassoComponent.html#details) |
| class | [MouseCursor](classjuce_1_1MouseCursor.html) |
|  | Represents a mouse cursor image. [More...](classjuce_1_1MouseCursor.html#details) |
| class | [MouseEvent](classjuce_1_1MouseEvent.html) |
|  | Contains position and status information about a mouse event. [More...](classjuce_1_1MouseEvent.html#details) |
| struct | [MouseWheelDetails](structjuce_1_1MouseWheelDetails.html) |
|  | Contains status information about a mouse wheel event. [More...](structjuce_1_1MouseWheelDetails.html#details) |
| struct | [PenDetails](structjuce_1_1PenDetails.html) |
|  | Contains status information about a pen event. [More...](structjuce_1_1PenDetails.html#details) |
| class | [MouseInactivityDetector](classjuce_1_1MouseInactivityDetector.html) |
|  | This object watches for mouse-events happening within a component, and if the mouse remains still for long enough, triggers an event to indicate that it has become inactive. [More...](classjuce_1_1MouseInactivityDetector.html#details) |
| class | [MouseInputSource](classjuce_1_1MouseInputSource.html) |
|  | Represents a linear source of mouse events from a mouse device or individual finger in a multi-touch environment. [More...](classjuce_1_1MouseInputSource.html#details) |
| class | [MouseListener](classjuce_1_1MouseListener.html) |
|  | A [MouseListener](classjuce_1_1MouseListener.html "A MouseListener can be registered with a component to receive callbacks about mouse events that happe...") can be registered with a component to receive callbacks about mouse events that happen to that component. [More...](classjuce_1_1MouseListener.html#details) |
| class | [SelectedItemSet](classjuce_1_1SelectedItemSet.html) |
|  | Manages a list of selectable items. [More...](classjuce_1_1SelectedItemSet.html#details) |
| class | [TextDragAndDropTarget](classjuce_1_1TextDragAndDropTarget.html) |
|  | Components derived from this class can have text dropped onto them by an external application. [More...](classjuce_1_1TextDragAndDropTarget.html#details) |
| class | [TooltipClient](classjuce_1_1TooltipClient.html) |
|  | Components that want to use pop-up tooltips should implement this interface. [More...](classjuce_1_1TooltipClient.html#details) |
| class | [SettableTooltipClient](classjuce_1_1SettableTooltipClient.html) |
|  | An implementation of [TooltipClient](classjuce_1_1TooltipClient.html "Components that want to use pop-up tooltips should implement this interface.") that stores the tooltip string and a method for changing it. [More...](classjuce_1_1SettableTooltipClient.html#details) |
| class | [MarkerList](classjuce_1_1MarkerList.html) |
|  | Holds a set of named marker points along a one-dimensional axis. [More...](classjuce_1_1MarkerList.html#details) |
| class | [RelativeCoordinate](classjuce_1_1RelativeCoordinate.html) |
|  | Expresses a coordinate as a dynamically evaluated expression. [More...](classjuce_1_1RelativeCoordinate.html#details) |
| class | [RelativeCoordinatePositionerBase](classjuce_1_1RelativeCoordinatePositionerBase.html) |
|  | Base class for Component::Positioners that are based upon relative coordinates. [More...](classjuce_1_1RelativeCoordinatePositionerBase.html#details) |
| class | [RelativeParallelogram](classjuce_1_1RelativeParallelogram.html) |
|  | A parallelogram defined by three [RelativePoint](classjuce_1_1RelativePoint.html "An X-Y position stored as a pair of RelativeCoordinate values.") positions. [More...](classjuce_1_1RelativeParallelogram.html#details) |
| class | [RelativePoint](classjuce_1_1RelativePoint.html) |
|  | An X-Y position stored as a pair of [RelativeCoordinate](classjuce_1_1RelativeCoordinate.html "Expresses a coordinate as a dynamically evaluated expression.") values. [More...](classjuce_1_1RelativePoint.html#details) |
| class | [RelativePointPath](classjuce_1_1RelativePointPath.html) |
|  | A path object that consists of [RelativePoint](classjuce_1_1RelativePoint.html "An X-Y position stored as a pair of RelativeCoordinate values.") coordinates rather than the normal fixed ones. [More...](classjuce_1_1RelativePointPath.html#details) |
| class | [RelativeRectangle](classjuce_1_1RelativeRectangle.html) |
|  | A rectangle stored as a set of [RelativeCoordinate](classjuce_1_1RelativeCoordinate.html "Expresses a coordinate as a dynamically evaluated expression.") values. [More...](classjuce_1_1RelativeRectangle.html#details) |
| class | [BooleanPropertyComponent](classjuce_1_1BooleanPropertyComponent.html) |
|  | A [PropertyComponent](classjuce_1_1PropertyComponent.html "A base class for a component that goes in a PropertyPanel and displays one of an item's properties.") that contains an on/off toggle button. [More...](classjuce_1_1BooleanPropertyComponent.html#details) |
| class | [ButtonPropertyComponent](classjuce_1_1ButtonPropertyComponent.html) |
|  | A [PropertyComponent](classjuce_1_1PropertyComponent.html "A base class for a component that goes in a PropertyPanel and displays one of an item's properties.") that contains a button. [More...](classjuce_1_1ButtonPropertyComponent.html#details) |
| class | [ChoicePropertyComponent](classjuce_1_1ChoicePropertyComponent.html) |
|  | A [PropertyComponent](classjuce_1_1PropertyComponent.html "A base class for a component that goes in a PropertyPanel and displays one of an item's properties.") that shows its value as a combo box. [More...](classjuce_1_1ChoicePropertyComponent.html#details) |
| class | [MultiChoicePropertyComponent](classjuce_1_1MultiChoicePropertyComponent.html) |
|  | A [PropertyComponent](classjuce_1_1PropertyComponent.html "A base class for a component that goes in a PropertyPanel and displays one of an item's properties.") that shows its value as an expandable list of ToggleButtons. [More...](classjuce_1_1MultiChoicePropertyComponent.html#details) |
| class | [PropertyComponent](classjuce_1_1PropertyComponent.html) |
|  | A base class for a component that goes in a [PropertyPanel](classjuce_1_1PropertyPanel.html "A panel that holds a list of PropertyComponent objects.") and displays one of an item's properties. [More...](classjuce_1_1PropertyComponent.html#details) |
| class | [PropertyPanel](classjuce_1_1PropertyPanel.html) |
|  | A panel that holds a list of [PropertyComponent](classjuce_1_1PropertyComponent.html "A base class for a component that goes in a PropertyPanel and displays one of an item's properties.") objects. [More...](classjuce_1_1PropertyPanel.html#details) |
| class | [SliderPropertyComponent](classjuce_1_1SliderPropertyComponent.html) |
|  | A [PropertyComponent](classjuce_1_1PropertyComponent.html "A base class for a component that goes in a PropertyPanel and displays one of an item's properties.") that shows its value as a slider. [More...](classjuce_1_1SliderPropertyComponent.html#details) |
| class | [TextPropertyComponent](classjuce_1_1TextPropertyComponent.html) |
|  | A [PropertyComponent](classjuce_1_1PropertyComponent.html "A base class for a component that goes in a PropertyPanel and displays one of an item's properties.") that shows its value as editable text. [More...](classjuce_1_1TextPropertyComponent.html#details) |
| class | [ComboBox](classjuce_1_1ComboBox.html) |
|  | A component that lets the user choose from a drop-down list of choices. [More...](classjuce_1_1ComboBox.html#details) |
| class | [ImageComponent](classjuce_1_1ImageComponent.html) |
|  | A component that simply displays an image. [More...](classjuce_1_1ImageComponent.html#details) |
| class | [Label](classjuce_1_1Label.html) |
|  | A component that displays a text string, and can optionally become a text editor when clicked. [More...](classjuce_1_1Label.html#details) |
| class | [ListBoxModel](classjuce_1_1ListBoxModel.html) |
|  | A subclass of this is used to drive a [ListBox](classjuce_1_1ListBox.html "A list of items that can be scrolled vertically."). [More...](classjuce_1_1ListBoxModel.html#details) |
| class | [ListBox](classjuce_1_1ListBox.html) |
|  | A list of items that can be scrolled vertically. [More...](classjuce_1_1ListBox.html#details) |
| class | [ProgressBar](classjuce_1_1ProgressBar.html) |
|  | A progress bar component. [More...](classjuce_1_1ProgressBar.html#details) |
| class | [SliderListener](classjuce_1_1SliderListener.html) |
|  | A class for receiving callbacks from a [Slider](classjuce_1_1Slider.html "A slider control for changing a value.") or [WebSliderRelay](classjuce_1_1WebSliderRelay.html "Helper class that relays audio parameter information to an object inside a WebBrowserComponent."). [More...](classjuce_1_1SliderListener.html#details) |
| class | [Slider](classjuce_1_1Slider.html) |
|  | A slider control for changing a value. [More...](classjuce_1_1Slider.html#details) |
| class | [TableHeaderComponent](classjuce_1_1TableHeaderComponent.html) |
|  | A component that displays a strip of column headings for a table, and allows these to be resized, dragged around, etc. [More...](classjuce_1_1TableHeaderComponent.html#details) |
| class | [TableListBoxModel](classjuce_1_1TableListBoxModel.html) |
|  | One of these is used by a [TableListBox](classjuce_1_1TableListBox.html "A table of cells, using a TableHeaderComponent as its header.") as the data model for the table's contents. [More...](classjuce_1_1TableListBoxModel.html#details) |
| class | [TableListBox](classjuce_1_1TableListBox.html) |
|  | A table of cells, using a [TableHeaderComponent](classjuce_1_1TableHeaderComponent.html "A component that displays a strip of column headings for a table, and allows these to be resized,...") as its header. [More...](classjuce_1_1TableListBox.html#details) |
| class | [TextEditor](classjuce_1_1TextEditor.html) |
|  | An editable text box. [More...](classjuce_1_1TextEditor.html#details) |
| class | [Toolbar](classjuce_1_1Toolbar.html) |
|  | A toolbar component. [More...](classjuce_1_1Toolbar.html#details) |
| class | [ToolbarItemComponent](classjuce_1_1ToolbarItemComponent.html) |
|  | A component that can be used as one of the items in a [Toolbar](classjuce_1_1Toolbar.html "A toolbar component."). [More...](classjuce_1_1ToolbarItemComponent.html#details) |
| class | [ToolbarItemFactory](classjuce_1_1ToolbarItemFactory.html) |
|  | A factory object which can create [ToolbarItemComponent](classjuce_1_1ToolbarItemComponent.html "A component that can be used as one of the items in a Toolbar.") objects. [More...](classjuce_1_1ToolbarItemFactory.html#details) |
| class | [ToolbarItemPalette](classjuce_1_1ToolbarItemPalette.html) |
|  | A component containing a list of toolbar items, which the user can drag onto a toolbar to add them. [More...](classjuce_1_1ToolbarItemPalette.html#details) |
| class | [TreeViewItem](classjuce_1_1TreeViewItem.html) |
|  | An item in a [TreeView](classjuce_1_1TreeView.html "A tree-view component."). [More...](classjuce_1_1TreeViewItem.html#details) |
| class | [TreeView](classjuce_1_1TreeView.html) |
|  | A tree-view component. [More...](classjuce_1_1TreeView.html#details) |
| class | [AlertWindow](classjuce_1_1AlertWindow.html) |
|  | A window that displays a message and has buttons for the user to react to it. [More...](classjuce_1_1AlertWindow.html#details) |
| class | [CallOutBox](classjuce_1_1CallOutBox.html) |
|  | A box with a small arrow that can be used as a temporary pop-up window to show extra controls when a button or other component is clicked. [More...](classjuce_1_1CallOutBox.html#details) |
| class | [ComponentPeer](classjuce_1_1ComponentPeer.html) |
|  | The [Component](classjuce_1_1Component.html "The base class for all JUCE user-interface objects.") class uses a [ComponentPeer](classjuce_1_1ComponentPeer.html "The Component class uses a ComponentPeer internally to create and manage a real operating-system wind...") internally to create and manage a real operating-system window. [More...](classjuce_1_1ComponentPeer.html#details) |
| class | [DialogWindow](classjuce_1_1DialogWindow.html) |
|  | A dialog-box style window. [More...](classjuce_1_1DialogWindow.html#details) |
| class | [DocumentWindow](classjuce_1_1DocumentWindow.html) |
|  | A resizable window with a title bar and maximise, minimise and close buttons. [More...](classjuce_1_1DocumentWindow.html#details) |
| class | [MessageBoxOptions](classjuce_1_1MessageBoxOptions.html) |
|  | Class used to create a set of options to pass to the [AlertWindow](classjuce_1_1AlertWindow.html "A window that displays a message and has buttons for the user to react to it.") and [NativeMessageBox](classjuce_1_1NativeMessageBox.html "This class contains some static methods for showing native alert windows.") methods for showing dialog boxes. [More...](classjuce_1_1MessageBoxOptions.html#details) |
| class | [NativeMessageBox](classjuce_1_1NativeMessageBox.html) |
|  | This class contains some static methods for showing native alert windows. [More...](classjuce_1_1NativeMessageBox.html#details) |
| class | [NativeScaleFactorNotifier](classjuce_1_1NativeScaleFactorNotifier.html) |
|  | Calls a function every time the native scale factor of a component's peer changes. [More...](classjuce_1_1NativeScaleFactorNotifier.html#details) |
| class | [ResizableWindow](classjuce_1_1ResizableWindow.html) |
|  | A base class for top-level windows that can be dragged around and resized. [More...](classjuce_1_1ResizableWindow.html#details) |
| class | [ScopedMessageBox](classjuce_1_1ScopedMessageBox.html) |
|  | Objects of this type can be used to programmatically close message boxes. [More...](classjuce_1_1ScopedMessageBox.html#details) |
| class | [ThreadWithProgressWindow](classjuce_1_1ThreadWithProgressWindow.html) |
|  | A thread that automatically pops up a modal dialog box with a progress bar and cancel button while it's busy running. [More...](classjuce_1_1ThreadWithProgressWindow.html#details) |
| class | [TooltipWindow](classjuce_1_1TooltipWindow.html) |
|  | A window that displays a pop-up tooltip when the mouse hovers over another component. [More...](classjuce_1_1TooltipWindow.html#details) |
| class | [TopLevelWindow](classjuce_1_1TopLevelWindow.html) |
|  | A base class for top-level windows. [More...](classjuce_1_1TopLevelWindow.html#details) |
| class | [VBlankAttachment](classjuce_1_1VBlankAttachment.html) |
|  | Helper class to synchronise [Component](classjuce_1_1Component.html "The base class for all JUCE user-interface objects.") updates to the vertical blank event of the display that the [Component](classjuce_1_1Component.html "The base class for all JUCE user-interface objects.") is presented on. [More...](classjuce_1_1VBlankAttachment.html#details) |
| struct | [WindowUtils](structjuce_1_1WindowUtils.html) |
|  | Windowing helper functions. [More...](structjuce_1_1WindowUtils.html#details) |
| class | [CodeDocument](classjuce_1_1CodeDocument.html) |
|  | A class for storing and manipulating a source code file. [More...](classjuce_1_1CodeDocument.html#details) |
| class | [CodeEditorComponent](classjuce_1_1CodeEditorComponent.html) |
|  | A text editor component designed specifically for source code. [More...](classjuce_1_1CodeEditorComponent.html#details) |
| class | [CodeTokeniser](classjuce_1_1CodeTokeniser.html) |
|  | A base class for tokenising code so that the syntax can be displayed in a code editor. [More...](classjuce_1_1CodeTokeniser.html#details) |
| class | [CPlusPlusCodeTokeniser](classjuce_1_1CPlusPlusCodeTokeniser.html) |
|  | A simple lexical analyser for syntax colouring of C++ code. [More...](classjuce_1_1CPlusPlusCodeTokeniser.html#details) |
| struct | [CppTokeniserFunctions](structjuce_1_1CppTokeniserFunctions.html) |
|  | Class containing some basic functions for simple tokenising of C++ code. [More...](structjuce_1_1CppTokeniserFunctions.html#details) |
| class | [LuaTokeniser](classjuce_1_1LuaTokeniser.html) |
| class | [XmlTokeniser](classjuce_1_1XmlTokeniser.html) |
| class | [FileBasedDocument](classjuce_1_1FileBasedDocument.html) |
|  | A class to take care of the logic involved with the loading/saving of some kind of document. [More...](classjuce_1_1FileBasedDocument.html#details) |
| class | [ActiveXControlComponent](classjuce_1_1ActiveXControlComponent.html) |
|  | A Windows-specific class that can create and embed an ActiveX control inside itself. [More...](classjuce_1_1ActiveXControlComponent.html#details) |
| class | [AndroidViewComponent](classjuce_1_1AndroidViewComponent.html) |
|  | An Android-specific class that can create and embed a View inside itself. [More...](classjuce_1_1AndroidViewComponent.html#details) |
| class | [HWNDComponent](classjuce_1_1HWNDComponent.html) |
|  | A Windows-specific class that can create and embed a HWND inside itself. [More...](classjuce_1_1HWNDComponent.html#details) |
| class | [NSViewComponent](classjuce_1_1NSViewComponent.html) |
|  | A Mac-specific class that can create and embed an NSView inside itself. [More...](classjuce_1_1NSViewComponent.html#details) |
| class | [UIViewComponent](classjuce_1_1UIViewComponent.html) |
|  | An iOS-specific class that can create and embed an UIView inside itself. [More...](classjuce_1_1UIViewComponent.html#details) |
| class | [XEmbedComponent](classjuce_1_1XEmbedComponent.html) |
|  | A Linux-specific class that can embed a foreign X11 widget. [More...](classjuce_1_1XEmbedComponent.html#details) |
| class | [AnimatedAppComponent](classjuce_1_1AnimatedAppComponent.html) |
|  | A base class for writing simple one-page graphical apps. [More...](classjuce_1_1AnimatedAppComponent.html#details) |
| class | [AppleRemoteDevice](classjuce_1_1AppleRemoteDevice.html) |
|  | Receives events from an Apple IR remote control device (Only available in OSX!). [More...](classjuce_1_1AppleRemoteDevice.html#details) |
| class | [BubbleMessageComponent](classjuce_1_1BubbleMessageComponent.html) |
|  | A speech-bubble component that displays a short message. [More...](classjuce_1_1BubbleMessageComponent.html#details) |
| class | [ColourSelector](classjuce_1_1ColourSelector.html) |
|  | A component that lets the user choose a colour. [More...](classjuce_1_1ColourSelector.html#details) |
| class | [KeyMappingEditorComponent](classjuce_1_1KeyMappingEditorComponent.html) |
|  | A component to allow editing of the keymaps stored by a [KeyPressMappingSet](classjuce_1_1KeyPressMappingSet.html "Manages and edits a list of keypresses, which it uses to invoke the appropriate command in an Applica...") object. [More...](classjuce_1_1KeyMappingEditorComponent.html#details) |
| class | [PreferencesPanel](classjuce_1_1PreferencesPanel.html) |
|  | A component with a set of buttons at the top for changing between pages of preferences. [More...](classjuce_1_1PreferencesPanel.html#details) |
| class | [PushNotifications](classjuce_1_1PushNotifications.html) |
|  | Singleton class responsible for push notifications functionality. [More...](classjuce_1_1PushNotifications.html#details) |
| class | [RecentlyOpenedFilesList](classjuce_1_1RecentlyOpenedFilesList.html) |
|  | Manages a set of files for use as a list of recently-opened documents. [More...](classjuce_1_1RecentlyOpenedFilesList.html#details) |
| class | [SplashScreen](classjuce_1_1SplashScreen.html) |
|  | A component for showing a splash screen while your app starts up. [More...](classjuce_1_1SplashScreen.html#details) |
| class | [SystemTrayIconComponent](classjuce_1_1SystemTrayIconComponent.html) |
|  | This component sits in the taskbar tray as a small icon. [More...](classjuce_1_1SystemTrayIconComponent.html#details) |
| class | [WebViewLifetimeListener](classjuce_1_1WebViewLifetimeListener.html) |
|  | Type for a listener registered with [WebBrowserComponent::Options::withWebViewLifetimeListener](classjuce_1_1WebBrowserComponent_1_1Options.html#a8d9f67179774d84891d0c78a7fefdce7 "Adds an object that will be notified when the WebBrowserComponent is constructed and destructed."). [More...](classjuce_1_1WebViewLifetimeListener.html#details) |
| class | [WebBrowserComponent](classjuce_1_1WebBrowserComponent.html) |
|  | A component that displays an embedded web browser. [More...](classjuce_1_1WebBrowserComponent.html#details) |
| class | [WebControlParameterIndexReceiver](classjuce_1_1WebControlParameterIndexReceiver.html) |
|  | This is a helper class for implementing [AudioProcessorEditor::getControlParameterIndex](classjuce_1_1AudioProcessorEditor.html#a038102e872a266f2189bfe696799fdc7 "Called by certain plug-in wrappers to find out whether a component is used to control a parameter.") with GUIs using a [WebBrowserComponent](classjuce_1_1WebBrowserComponent.html "A component that displays an embedded web browser."). [More...](classjuce_1_1WebControlParameterIndexReceiver.html#details) |
| class | [WebSliderRelay](classjuce_1_1WebSliderRelay.html) |
|  | Helper class that relays audio parameter information to an object inside a [WebBrowserComponent](classjuce_1_1WebBrowserComponent.html "A component that displays an embedded web browser."). [More...](classjuce_1_1WebSliderRelay.html#details) |
| class | [WebToggleButtonRelay](classjuce_1_1WebToggleButtonRelay.html) |
|  | Helper class that relays audio parameter information to an object inside a [WebBrowserComponent](classjuce_1_1WebBrowserComponent.html "A component that displays an embedded web browser."). [More...](classjuce_1_1WebToggleButtonRelay.html#details) |
| class | [WebComboBoxRelay](classjuce_1_1WebComboBoxRelay.html) |
|  | Helper class that relays audio parameter information to an object inside a [WebBrowserComponent](classjuce_1_1WebBrowserComponent.html "A component that displays an embedded web browser."). [More...](classjuce_1_1WebComboBoxRelay.html#details) |
| class | [JavascriptEngine](classjuce_1_1JavascriptEngine.html) |
|  | This class is a wrapper around QuickJS, an ES2023 compliant, embeddable javascript engine. [More...](classjuce_1_1JavascriptEngine.html#details) |
| class | [JSCursor](classjuce_1_1JSCursor.html) |
|  | A high-level wrapper around an owning root [JSObject](classjuce_1_1JSObject.html "A JSObject represents an owning reference to the underlying JS object, meaning it will remain valid e...") and a hierarchical path relative to it. [More...](classjuce_1_1JSCursor.html#details) |
| class | [JSObject](classjuce_1_1JSObject.html) |
|  | A [JSObject](classjuce_1_1JSObject.html "A JSObject represents an owning reference to the underlying JS object, meaning it will remain valid e...") represents an owning reference to the underlying JS object, meaning it will remain valid even if a subsequent script execution deletes other handles to it. [More...](classjuce_1_1JSObject.html#details) |
| class | [Draggable3DOrientation](classjuce_1_1Draggable3DOrientation.html) |
|  | Stores a 3D orientation, which can be rotated by dragging with the mouse. [More...](classjuce_1_1Draggable3DOrientation.html#details) |
| class | [Matrix3D](classjuce_1_1Matrix3D.html) |
|  | A 4x4 3D transformation matrix. [More...](classjuce_1_1Matrix3D.html#details) |
| class | [Quaternion](classjuce_1_1Quaternion.html) |
|  | Holds a quaternion (a 3D vector and a scalar value). [More...](classjuce_1_1Quaternion.html#details) |
| class | [Vector3D](classjuce_1_1Vector3D.html) |
|  | A three-coordinate vector. [More...](classjuce_1_1Vector3D.html#details) |
| class | [OpenGLContext](classjuce_1_1OpenGLContext.html) |
|  | Creates an OpenGL context, which can be attached to a component. [More...](classjuce_1_1OpenGLContext.html#details) |
| class | [OpenGLFrameBuffer](classjuce_1_1OpenGLFrameBuffer.html) |
|  | Creates an openGL frame buffer. [More...](classjuce_1_1OpenGLFrameBuffer.html#details) |
| struct | [OpenGLGraphicsContextCustomShader](structjuce_1_1OpenGLGraphicsContextCustomShader.html) |
|  | Used to create custom shaders for use with an openGL 2D rendering context. [More...](structjuce_1_1OpenGLGraphicsContextCustomShader.html#details) |
| class | [OpenGLHelpers](classjuce_1_1OpenGLHelpers.html) |
|  | A set of miscellaneous openGL helper functions. [More...](classjuce_1_1OpenGLHelpers.html#details) |
| class | [OpenGLImageType](classjuce_1_1OpenGLImageType.html) |
|  | A type of [ImagePixelData](classjuce_1_1ImagePixelData.html "This is a base class for holding image data in implementation-specific ways.") that stores its image data in an OpenGL framebuffer, allowing a JUCE [Image](classjuce_1_1Image.html "Holds a fixed-size bitmap.") object to wrap a framebuffer. [More...](classjuce_1_1OpenGLImageType.html#details) |
| class | [OpenGLPixelFormat](classjuce_1_1OpenGLPixelFormat.html) |
|  | Represents the various properties of an OpenGL pixel format. [More...](classjuce_1_1OpenGLPixelFormat.html#details) |
| class | [OpenGLRenderer](classjuce_1_1OpenGLRenderer.html) |
|  | A base class that should be implemented by classes which want to render openGL on a background thread. [More...](classjuce_1_1OpenGLRenderer.html#details) |
| class | [OpenGLShaderProgram](classjuce_1_1OpenGLShaderProgram.html) |
|  | Manages an OpenGL shader program. [More...](classjuce_1_1OpenGLShaderProgram.html#details) |
| class | [OpenGLTexture](classjuce_1_1OpenGLTexture.html) |
|  | Creates an openGL texture from an [Image](classjuce_1_1Image.html "Holds a fixed-size bitmap."). [More...](classjuce_1_1OpenGLTexture.html#details) |
| class | [OpenGLAppComponent](classjuce_1_1OpenGLAppComponent.html) |
|  | A base class for writing simple one-page graphical apps. [More...](classjuce_1_1OpenGLAppComponent.html#details) |
| class | [OSCAddress](classjuce_1_1OSCAddress.html) |
|  | An OSC address. [More...](classjuce_1_1OSCAddress.html#details) |
| class | [OSCAddressPattern](classjuce_1_1OSCAddressPattern.html) |
|  | An OSC address pattern. [More...](classjuce_1_1OSCAddressPattern.html#details) |
| class | [OSCArgument](classjuce_1_1OSCArgument.html) |
|  | An OSC argument. [More...](classjuce_1_1OSCArgument.html#details) |
| class | [OSCBundle](classjuce_1_1OSCBundle.html) |
|  | An OSC bundle. [More...](classjuce_1_1OSCBundle.html#details) |
| class | [OSCMessage](classjuce_1_1OSCMessage.html) |
|  | An OSC [Message](classjuce_1_1Message.html "The base class for objects that can be sent to a MessageListener."). [More...](classjuce_1_1OSCMessage.html#details) |
| class | [OSCReceiver](classjuce_1_1OSCReceiver.html) |
|  | A class for receiving OSC data. [More...](classjuce_1_1OSCReceiver.html#details) |
| class | [OSCSender](classjuce_1_1OSCSender.html) |
|  | An OSC message sender. [More...](classjuce_1_1OSCSender.html#details) |
| class | [OSCTimeTag](classjuce_1_1OSCTimeTag.html) |
|  | An OSC time tag. [More...](classjuce_1_1OSCTimeTag.html#details) |
| class | [OSCTypes](classjuce_1_1OSCTypes.html) |
|  | The definitions of supported OSC types and their associated OSC type tags, as defined in the OpenSoundControl 1.0 specification. [More...](classjuce_1_1OSCTypes.html#details) |
| struct | [OSCColour](structjuce_1_1OSCColour.html) |
|  | Holds a 32-bit RGBA colour for passing to and from an [OSCArgument](classjuce_1_1OSCArgument.html "An OSC argument."). [More...](structjuce_1_1OSCColour.html#details) |
| struct | [OSCException](structjuce_1_1OSCException.html) |
|  | Base class for exceptions that can be thrown by methods in the OSC module. [More...](structjuce_1_1OSCException.html#details) |
| struct | [OSCFormatError](structjuce_1_1OSCFormatError.html) |
|  | Exception type thrown when the OSC module fails to parse something because of a data format not compatible with the OpenSoundControl 1.0 specification. [More...](structjuce_1_1OSCFormatError.html#details) |
| struct | [OSCInternalError](structjuce_1_1OSCInternalError.html) |
|  | Exception type thrown in cases of unexpected errors in the OSC module. [More...](structjuce_1_1OSCInternalError.html#details) |
| class | [InAppPurchases](classjuce_1_1InAppPurchases.html) |
|  | Provides in-app purchase functionality. [More...](classjuce_1_1InAppPurchases.html#details) |
| class | [KeyGeneration](classjuce_1_1KeyGeneration.html) |
|  | Contains static utilities for generating key-files that can be unlocked by the [OnlineUnlockStatus](classjuce_1_1OnlineUnlockStatus.html "A base class for online unlocking systems.") class. [More...](classjuce_1_1KeyGeneration.html#details) |
| class | [OnlineUnlockForm](classjuce_1_1OnlineUnlockForm.html) |
|  | Acts as a GUI which asks the user for their details, and calls the appropriate methods on your [OnlineUnlockStatus](classjuce_1_1OnlineUnlockStatus.html "A base class for online unlocking systems.") object to attempt to register the app. [More...](classjuce_1_1OnlineUnlockForm.html#details) |
| class | [OnlineUnlockStatus](classjuce_1_1OnlineUnlockStatus.html) |
|  | A base class for online unlocking systems. [More...](classjuce_1_1OnlineUnlockStatus.html#details) |
| class | [TracktionMarketplaceStatus](classjuce_1_1TracktionMarketplaceStatus.html) |
|  | An implementation of the [OnlineUnlockStatus](classjuce_1_1OnlineUnlockStatus.html "A base class for online unlocking systems.") class which talks to the Tracktion Marketplace server. [More...](classjuce_1_1TracktionMarketplaceStatus.html#details) |
| class | [CameraDevice](classjuce_1_1CameraDevice.html) |
|  | Controls any video capture devices that might be available. [More...](classjuce_1_1CameraDevice.html#details) |
| class | [VideoComponent](classjuce_1_1VideoComponent.html) |
|  | A component that can play a movie. [More...](classjuce_1_1VideoComponent.html#details) |

|  |  |
| --- | --- |
| Typedefs | |
| using | [AudioSampleBuffer](#a93e7e971f9fc6c8526ff711707ab68eb) = [AudioBuffer](classjuce_1_1AudioBuffer.html)<float> |
|  | A multi-channel buffer of 32-bit floating point audio samples. |
| using | [MidiKeyboardStateListener](#a46f9ac85b2a1b8f5ede1bd712723f9fe) = [MidiKeyboardState::Listener](classjuce_1_1MidiKeyboardState_1_1Listener.html) |
| using | [WindowedSincInterpolator](#ae1f9c24a2aaf1f80e2cc3f496e44d7f5) = [Interpolators::WindowedSinc](classjuce_1_1Interpolators.html#a553320993cde68d4ef80e685c39ad10a) |
|  | An interpolator for resampling a stream of floats using high order windowed (hann) sinc interpolation, recommended for high quality resampling. |
| using | [LagrangeInterpolator](#a6693e6b8df635d6c6bd8d7bf3ccc72a3) = [Interpolators::Lagrange](classjuce_1_1Interpolators.html#a71d61b2dc85961bb1eb49ed4fa9aabc8) |
|  | An interpolator for resampling a stream of floats using 4-point lagrange interpolation. |
| using | [CatmullRomInterpolator](#af50be3beb912ba5d4a4dc9b02a0845f0) = [Interpolators::CatmullRom](classjuce_1_1Interpolators.html#ad61ba940da9728b999056c3b36643692) |
|  | An interpolator for resampling a stream of floats using Catmull-Rom interpolation. |
| using | [LinearInterpolator](#aaf377930f58a776a6fa0cd67faadc768) = [Interpolators::Linear](classjuce_1_1Interpolators.html#a99b79b8cdfdd6601bbce76e907b70845) |
|  | An interpolator for resampling a stream of floats using linear interpolation. |
| using | [ZeroOrderHoldInterpolator](#a6dceea50807d553c1d057ea51c2b0a7c) = [Interpolators::ZeroOrderHold](classjuce_1_1Interpolators.html#a20246ba81ee063fea3a8809813982b98) |
|  | An interpolator for resampling a stream of floats using zero order hold interpolation. |
| template<typename FloatType> | |
| using | [LinearSmoothedValue](#a9ae16244dda62ba3b1105ca6ccefe05a) = [SmoothedValue](classjuce_1_1SmoothedValue.html) <FloatType, [ValueSmoothingTypes::Linear](structjuce_1_1ValueSmoothingTypes_1_1Linear.html)> |
| template<typename ListenerClass> | |
| using | [ThreadSafeListenerList](#a89305a903cf3cc8e997c35bd03f20ff7) = [ListenerList](classjuce_1_1ListenerList.html)<ListenerClass, [Array](classjuce_1_1Array.html)<ListenerClass\*, [CriticalSection](classjuce_1_1CriticalSection.html)>> |
|  | A thread safe version of the [ListenerList](classjuce_1_1ListenerList.html "Holds a set of objects and can invoke a member function callback on each object in the set with a sin...") class. |
| using | [Nullopt](#adc6871d87e277bac1bc551ec010e76a3) = std::nullopt\_t |
| using | [int8](#a8e813bb68bb4ad638d355fe41e9fcfe3) = signed char |
|  | A platform-independent 8-bit signed integer type. |
| using | [uint8](#ae9bc0769033f3a8baf7195c633eb2789) = unsigned char |
|  | A platform-independent 8-bit unsigned integer type. |
| using | [int16](#a55ed36ae2f7b3e8398e15d983f692f53) = signed short |
|  | A platform-independent 16-bit signed integer type. |
| using | [uint16](#a271a58626ca6e9b8c4e0e6d70f4f197b) = unsigned short |
|  | A platform-independent 16-bit unsigned integer type. |
| using | [int32](#ab1a8c446c6e1cd3e4bd845b255c0eade) = signed int |
|  | A platform-independent 32-bit signed integer type. |
| using | [uint32](#a49503ea465acbe79f78e29642fdee050) = unsigned int |
|  | A platform-independent 32-bit unsigned integer type. |
| using | [int64](#a6afa306885ea6220ef17d2a02cfa7f0a) = long long |
|  | A platform-independent 64-bit integer type. |
| using | [uint64](#a2a831a96019763c93ef9acd9b7d5e975) = unsigned long long |
|  | A platform-independent 64-bit unsigned integer type. |
| using | [pointer\_sized\_int](#ad799a5fc49e67ae43205be807599f925) = int |
|  | A signed integer type that's guaranteed to be large enough to hold a pointer without truncating it. |
| using | [pointer\_sized\_uint](#ae2af0c7a5d42a01058c5a333d3db0075) = unsigned int |
|  | An unsigned integer type that's guaranteed to be large enough to hold a pointer without truncating it. |
| template<typename A, typename B> | |
| using | [DisableIfSameOrDerived](#a34c66c9358902b47b394526ae0addeaf) = std::enable\_if\_t<! std::is\_base\_of\_v<A, std::remove\_reference\_t<B>>> |
|  | Can be used to disable template constructors that would otherwise cause ambiguity with compiler-generated copy and move constructors. |
| using | [juce\_wchar](#a7e33e94788af96bd19c405301b321541) = wchar\_t |
|  | A platform-independent 32-bit unicode character type. |
| using | [ScopedLock](#a1a0cc759b072352d15b690cd11236503) = [CriticalSection::ScopedLockType](classjuce_1_1CriticalSection.html#a353a24e790f0fc4938d346f108724f15) |
|  | Automatically locks and unlocks a [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.") object. |
| using | [ScopedUnlock](#aa38c37b0aae96000c39760c35ec08fa3) = [CriticalSection::ScopedUnlockType](classjuce_1_1CriticalSection.html#a420a586bb132485b43d12e228946de0f) |
|  | Automatically unlocks and re-locks a [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.") object. |
| using | [ScopedTryLock](#a4d27318b27a7dd336efd9021daf28b7e) = [CriticalSection::ScopedTryLockType](classjuce_1_1CriticalSection.html#ac4f7d9cd17c2a7df122578620e793431) |
|  | Automatically tries to lock and unlock a [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.") object. |
| using | [MessageCallbackFunction](#a8affb2056c47fa4f3f6410ca8af17d68) = void\* (void\* userData) |
|  | See [MessageManager::callFunctionOnMessageThread()](classjuce_1_1MessageManager.html#a61dc8c08f968959659efcfd4f2a615b1 "Calls a function using the message-thread.") for use of this function type. |
| using | [CommandID](#a4d7e27662ad1aa7d15466d2ce0d5a6d7) = int |
|  | A type used to hold the unique ID for an application command. |
| using | [OSCType](#a9745f351865eafdc458f5e616679803a) = char |
|  | The type used for OSC type tags. |
| using | [OSCTypeList](#a9a9a6b4416868f14c0dc323228c42a6a) = [Array](classjuce_1_1Array.html)<[OSCType](#a9745f351865eafdc458f5e616679803a)> |
|  | The type used for OSC type tag strings. |

|  |  |
| --- | --- |
| Enumerations | |
| enum class | [SysexExtractorCallbackKind](#a1163e395d3cf08d9d3e24e4b8bc5780a) { [notSysex](#a1163e395d3cf08d9d3e24e4b8bc5780aa6d9a5fdb1fa280b9b7767cd24d0b9980) , [ongoingSysex](#a1163e395d3cf08d9d3e24e4b8bc5780aa6cd9f427a4238c512ad3aa630e9bff1a) , [lastSysex](#a1163e395d3cf08d9d3e24e4b8bc5780aa828f4fe63c9cd3a57189e79de1496d00) } |
| enum class | [WASAPIDeviceMode](#ad82a8d2a881029a62eca2349eb632186) { [shared](#ad82a8d2a881029a62eca2349eb632186a9e81e7b963c71363e2fb3eefcfecfc0e) , [exclusive](#ad82a8d2a881029a62eca2349eb632186aa4293995cfbfa9ce60ce71ade2ff75f7) , [sharedLowLatency](#ad82a8d2a881029a62eca2349eb632186ab7abf58423a4c6cda9d00bbc2f41e424) } |
|  | Available modes for the WASAPI audio device. [More...](#ad82a8d2a881029a62eca2349eb632186) |
| enum class | [IncrementRef](#ad973824dbcdf2b28762907b8b18d90cf) { [no](#ad973824dbcdf2b28762907b8b18d90cfa7fa3b767c460b54a2be4d49030b349c7) , [yes](#ad973824dbcdf2b28762907b8b18d90cfaa6105c0a611b41b08f1209506350279e) } |
| enum | [NotificationType](#a83dee73cabc49b06c9dde515281c9a05) { [dontSendNotification](#a83dee73cabc49b06c9dde515281c9a05a87c5f1f4dbbbe68431c726853bbed26d) = 0 , [sendNotification](#a83dee73cabc49b06c9dde515281c9a05a417a4e408b0032a4ff1758c2f2b55199) = 1 , [sendNotificationSync](#a83dee73cabc49b06c9dde515281c9a05a49c3b1d19e59bc4d125f467ed76a52dc) , [sendNotificationAsync](#a83dee73cabc49b06c9dde515281c9a05a0ce40142ce57ca92b73c18bc0bc46a50) } |
|  | These enums are used in various classes to indicate whether a notification event should be sent out. [More...](#a83dee73cabc49b06c9dde515281c9a05) |
| enum class | [TypefaceMetricsKind](#abfba641855081860183568277aee04be) { [legacy](#abfba641855081860183568277aee04bea228c70bfc5589c58c044e03fff0e17eb) , [portable](#abfba641855081860183568277aee04bea1a8056c59b33ba44a02b0fc6dee44e83) } |
|  | Identifiers for different styles of typeface metrics. [More...](#abfba641855081860183568277aee04be) |
| enum class | [AccessibilityActionType](#ab180870a09338a319b60d561268c5ae5) { [press](#ab180870a09338a319b60d561268c5ae5a5f0038e170564c7ad98d949c741a4da2) , [toggle](#ab180870a09338a319b60d561268c5ae5a41f984bb082af806e510740db289125d) , [focus](#ab180870a09338a319b60d561268c5ae5a1818d506396d77b3d035f719885c4cd1) , [showMenu](#ab180870a09338a319b60d561268c5ae5a0f8f22cec0b5290442063cf4afd904c0) } |
|  | An action that can be performed by an accessible UI element. [More...](#ab180870a09338a319b60d561268c5ae5) |
| enum class | [AccessibilityEvent](#a70b306a3a4dafb4b6dfd08a82d8cda1b) {     [valueChanged](#a70b306a3a4dafb4b6dfd08a82d8cda1ba0e58a4fa4b8e6bc7353a97f4761f776f) , [titleChanged](#a70b306a3a4dafb4b6dfd08a82d8cda1ba92b949dc5ba1c8a9350dc50c360c58f2) , [structureChanged](#a70b306a3a4dafb4b6dfd08a82d8cda1ba6248bca3a26cd6706123719a3f415f50) , [textSelectionChanged](#a70b306a3a4dafb4b6dfd08a82d8cda1ba69519c5203f870e0212e2d70c06590ef) ,     [textChanged](#a70b306a3a4dafb4b6dfd08a82d8cda1ba110dcea3c884b28f8df739cde6bdfb8d) , [rowSelectionChanged](#a70b306a3a4dafb4b6dfd08a82d8cda1ba26feab286efd30bad142d8d0a36612ab)   } |
|  | A list of events that can be notified to any subscribed accessibility clients. [More...](#a70b306a3a4dafb4b6dfd08a82d8cda1b) |
| enum class | [AccessibilityRole](#af1df29c6f2a82ee84dcfe4e7cd4ff60a) {     [button](#af1df29c6f2a82ee84dcfe4e7cd4ff60aace50a09343724eb82df11390e2c1de18) , [toggleButton](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa23288070d70bf4cab9c872a69122d194) , [radioButton](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa2e7008a595f5b685cf288c4614cdd6fb) , [comboBox](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa9ae1381b12869863de7558f3e409f76f) ,     [image](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa78805a221a988e79ef3f42d7c5bfd418) , [slider](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa10bf08f0bbd6689475be65b4ae441bd9) , [label](#af1df29c6f2a82ee84dcfe4e7cd4ff60aad304ba20e96d87411588eeabac850e34) , [staticText](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa456e9043e812627e960fce45168f8f86) ,     [editableText](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa68e62dc347dc38cebaae9686ff4037ad) , [menuItem](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa23799cd556bc3311f8fc3e8dd83c8b47) , [menuBar](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa5772d4d0f93680f63cdd08b5eb3a8745) , [popupMenu](#af1df29c6f2a82ee84dcfe4e7cd4ff60aabe27c2833cfbd7ffce9806dc77107f8e) ,     [table](#af1df29c6f2a82ee84dcfe4e7cd4ff60aaaab9e1de16f38176f86d7a92ba337a8d) , [tableHeader](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa26ba19743fa1b879878dd9e65d63c3b5) , [column](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa1afd32818d1c9525f82aff4c09efd254) , [row](#af1df29c6f2a82ee84dcfe4e7cd4ff60aaf1965a857bc285d26fe22023aa5ab50d) ,     [cell](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa8d27600b0cae5308441ddf6d9bb3c74c) , [hyperlink](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa0f6811b05660fde57651fda214919653) , [list](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa10ae9fc7d453b0dd525d0edf2ede7961) , [listItem](#af1df29c6f2a82ee84dcfe4e7cd4ff60aab2ccae59a7c62d25a281ce1ab70ec47c) ,     [tree](#af1df29c6f2a82ee84dcfe4e7cd4ff60aac0af77cf8294ff93a5cdb2963ca9f038) , [treeItem](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa7e45214b5b35a9c04ea957905bfbc475) , [progressBar](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa9e14d62b580f97f6e3a0ec502ab394e5) , [group](#af1df29c6f2a82ee84dcfe4e7cd4ff60aadb0f6f37ebeb6ea09489124345af2a45) ,     [dialogWindow](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa50328b0a44f9941c3ff8f90c21483688) , [window](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa05b8c74cbd96fbf2de4c1a352702fbf4) , [scrollBar](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa5d1f5486649a4bad621b1c4b13a5092e) , [tooltip](#af1df29c6f2a82ee84dcfe4e7cd4ff60aaddbfc1b6aa0ad4d79c5dac7aa3b44888) ,     [splashScreen](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa4850d0c3f2f158533b60acdad4ff9922) , [ignored](#af1df29c6f2a82ee84dcfe4e7cd4ff60aaf3f98c5d41d7c992a6fb63799f700f2b) , [unspecified](#af1df29c6f2a82ee84dcfe4e7cd4ff60aad415f0e30c471dfdd9bc4f827329ef48)   } |
|  | The list of available roles for an [AccessibilityHandler](classjuce_1_1AccessibilityHandler.html "Base class for accessible Components.") object. [More...](#af1df29c6f2a82ee84dcfe4e7cd4ff60a) |
| enum class | [MessageBoxIconType](#a564581792127c08482527ce9ef861a7a) { [NoIcon](#a564581792127c08482527ce9ef861a7aa6ab82d6f3a25f486f2eca9d2d0ec2985) , [QuestionIcon](#a564581792127c08482527ce9ef861a7aa49bd215cebe9a92fbb9ab5af2c9a617c) , [WarningIcon](#a564581792127c08482527ce9ef861a7aa197694d9a43d5b9e0ddc804bd5aecf46) , [InfoIcon](#a564581792127c08482527ce9ef861a7aaa5604901b261df3aa4c571a8a4eaafdb) } |
|  | The type of icon to show in the dialog box. [More...](#a564581792127c08482527ce9ef861a7a) |

|  |  |
| --- | --- |
| Functions | |
| template<typename ValueType> | |
| [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)< ValueType > | [makeAnimationLimits](#a6297e7da153f261d1ddfc6ea7461116f) (const ValueType &[end](#a5050fe52825e9808a414c41cb63f203d)) |
|  | Creates an instance of [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html "Helper class for using linear interpolation between a begin and an end value."), deducing ValueType from the function argument. |
| template<typename ValueType> | |
| [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)< ValueType > | [makeAnimationLimits](#adce340d870896074373c7b0579974f4e) (const ValueType &[begin](#af34431f7bddb013e26aa5d927bb3f3dc), const ValueType &[end](#a5050fe52825e9808a414c41cb63f203d)) |
|  | Creates an instance of [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html "Helper class for using linear interpolation between a begin and an end value."), deducing ValueType from the function arguments. |
| template<typename Type> | |
| bool | [operator==](#ad8f2ae9ddea363b79a3ff5d94d5ba1d9) (const [AudioBuffer](classjuce_1_1AudioBuffer.html)< Type > &a, const [AudioBuffer](classjuce_1_1AudioBuffer.html)< Type > &b) |
| template<typename Type> | |
| bool | [operator!=](#ad14d1aa297079a0d1dd0935f267f7a02) (const [AudioBuffer](classjuce_1_1AudioBuffer.html)< Type > &a, const [AudioBuffer](classjuce_1_1AudioBuffer.html)< Type > &b) |
| std::unique\_ptr< [AudioProcessor](classjuce_1_1AudioProcessor.html) > | [createPluginFilterOfType](#ac826931c53a74ce18b7245f8f0968eb4) ([AudioProcessor::WrapperType](classjuce_1_1AudioProcessor.html#a150f6effa552ade329df6dd7dd29b158) type) |
| void | [addDefaultFormatsToManager](#a3896f65fc15ca3142754e27fc44161f2) ([AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html) &) |
|  | Add all standard plugin formats to the [AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html "This maintains a list of known AudioPluginFormats."), *with* UI support. |
| void | [addHeadlessDefaultFormatsToManager](#acc4f0ab63e5615e24558498e7eff6524) ([AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html) &) |
|  | Add all standard plugin formats to the [AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html "This maintains a list of known AudioPluginFormats."), *without* UI support. |
| template<typename Obj, typename Member, typename... Ts> | |
| constexpr Obj | [makeARASizedStruct](#a7cd90270e3feb9f6dca64ec77485aec3) (Member Obj::\*member, Ts &&... ts) |
| void [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) | [createARAFactoryAsync](#aae6a007f4da9471543e3d9b6f3fd66e6) ([AudioPluginInstance](classjuce_1_1AudioPluginInstance.html) &instance, std::function< void([ARAFactoryWrapper](classjuce_1_1ARAFactoryWrapper.html))> cb) |
|  | Calls the provided callback with an [ARAFactoryWrapper](classjuce_1_1ARAFactoryWrapper.html "Encapsulates an ARAFactory pointer and makes sure that it remains in a valid state for the lifetime o...") object obtained from the provided [AudioPluginInstance](classjuce_1_1AudioPluginInstance.html "Base class for an active instance of a plugin."). |
| static bool | [arrayContainsPlugin](#a0e344175d4b23e66fb78f3e5cb1a465f) (const [OwnedArray](classjuce_1_1OwnedArray.html)< [PluginDescription](classjuce_1_1PluginDescription.html) > &list, const [PluginDescription](classjuce_1_1PluginDescription.html) &desc) |
| template<class ElementType, class ElementComparator> | |
| static void | [sortArray](#a70141894e550605f902d768059d6b7df) (ElementComparator &comparator, ElementType \*const array, int firstElement, int lastElement, const bool retainOrderOfEquivalentItems) |
|  | Sorts a range of elements in an array. |
| template<class ElementType, class ElementComparator> | |
| static int | [findInsertIndexInSortedArray](#a2757ab4ecb4f53429578872341d4a997) (ElementComparator &comparator, ElementType \*const array, const ElementType newElement, int firstElement, int lastElement) |
|  | Searches a sorted array of elements, looking for the index at which a specified value should be inserted for it to be in the correct order. |
| template<typename Begin, typename End = Begin> | |
| constexpr auto | [makeRange](#a9607e3c1c1d039fbc3ac1e17d9203776) (Begin [begin](#af34431f7bddb013e26aa5d927bb3f3dc), End [end](#a5050fe52825e9808a414c41cb63f203d)) |
|  | Given two iterators "begin" and "end", returns an [IteratorPair](classjuce_1_1IteratorPair.html "Wraps a pair of iterators, providing member begin() and end() functions that return those iterators.") with a member [begin()](#af34431f7bddb013e26aa5d927bb3f3dc "Returns the iterator that was passed in.") and [end()](#a5050fe52825e9808a414c41cb63f203d "Returns a default-constructed sentinel value.") function. |
| template<typename [Range](classjuce_1_1Range.html), typename Index = detail::withAdlSize::AdlSignedSize<Range>> | |
| constexpr auto | [enumerate](#a21e72d722b651b7b2da014254bc51988) ([Range](classjuce_1_1Range.html) &&range, Index startingValue={}) |
|  | Given a range and an optional starting offset, returns an [IteratorPair](classjuce_1_1IteratorPair.html "Wraps a pair of iterators, providing member begin() and end() functions that return those iterators.") that holds EnumerateIterators wrapping the [begin()](#af34431f7bddb013e26aa5d927bb3f3dc "Returns the iterator that was passed in.") and [end()](#a5050fe52825e9808a414c41cb63f203d "Returns a default-constructed sentinel value.") of the range. |
| template<size\_t len, typename T> | |
| bool | [operator!=](#ad9ae95015a2e99290c79a3245fc6c48e) (const FixedSizeFunction< len, T > &fn, std::nullptr\_t) |
| template<size\_t len, typename T> | |
| bool | [operator!=](#acc85b98b0fb05b15b9b66e2bcecab56e) (std::nullptr\_t, const FixedSizeFunction< len, T > &fn) |
| template<size\_t len, typename T> | |
| bool | [operator==](#a655ad2c7e78f3d554455a5f5a91e29a6) (const FixedSizeFunction< len, T > &fn, std::nullptr\_t) |
| template<size\_t len, typename T> | |
| bool | [operator==](#a36dac46f4558be497278aaa5dc40a8f6) (std::nullptr\_t, const FixedSizeFunction< len, T > &fn) |
| template<typename [Value](classjuce_1_1Value.html)> | |
| [Optional](classjuce_1_1Optional.html)< std::decay\_t< [Value](classjuce_1_1Value.html) > > | [makeOptional](#a1db8004774c0a9a9dfcf45d9270eaf1a) ([Value](classjuce_1_1Value.html) &&v) |
| template<typename T, typename End> | |
|  | [Span](#aa721a18622d1e3934b30acb0b132b2dc) (T, End) -> Span< std::remove\_pointer\_t< decltype(detail::toAddress(std::declval< T >()))> > |
| template<typename T, size\_t N> | |
|  | [Span](#a586d86bc65dc714026936f794ddc5df3) (T(&)[N]) -> Span< T, N > |
| template<typename T, size\_t N> | |
|  | [Span](#a6a022f60bd0897c3ab1ae9b8a998e43b) (std::array< T, N > &) -> Span< T, N > |
| template<typename T, size\_t N> | |
|  | [Span](#a7777941d32533eca3e649ea5ea574cb4) (const std::array< T, N > &) -> Span< const T, N > |
| template<typename [Range](classjuce_1_1Range.html)> | |
|  | [Span](#af74afe73840df16b1b8b9c06fa6028b4) ([Range](classjuce_1_1Range.html) &&r) -> Span< std::remove\_pointer\_t< decltype(std::data(r))> > |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator==](#af2de58d960317a01043b5d9fff58dc1a) (const [var](classjuce_1_1var.html) &, const [var](classjuce_1_1var.html) &) |
|  | Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator!=](#a2965a0934565d6e7352ca27b613d8e23) (const [var](classjuce_1_1var.html) &, const [var](classjuce_1_1var.html) &) |
|  | Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator<](#a6a4b06fc6c5d80dd209174bba7eda89d) (const [var](classjuce_1_1var.html) &, const [var](classjuce_1_1var.html) &) |
|  | Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator<=](#a249f2b2f9fb8bbafd5bc5128ccda1970) (const [var](classjuce_1_1var.html) &, const [var](classjuce_1_1var.html) &) |
|  | Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator>](#a1762f00d17e4eddf773a47edabc38c89) (const [var](classjuce_1_1var.html) &, const [var](classjuce_1_1var.html) &) |
|  | Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator>=](#a7fc1f7d229990cdf2152607e47adffac) (const [var](classjuce_1_1var.html) &, const [var](classjuce_1_1var.html) &) |
|  | Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator==](#ac18c643e6804b95e45a32040d1f9f40f) (const [var](classjuce_1_1var.html) &, const [String](classjuce_1_1String.html) &) |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator!=](#a2cd50badc9e17eaa9a2f356d4800d96b) (const [var](classjuce_1_1var.html) &, const [String](classjuce_1_1String.html) &) |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator==](#ad5c7cb48b5df5049d71ce230f7e84c3b) (const [var](classjuce_1_1var.html) &, const char \*) |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator!=](#a194102d1163982a11b246a5ca1db86c7) (const [var](classjuce_1_1var.html) &, const char \*) |
| const [DirectoryEntry](classjuce_1_1DirectoryEntry.html) & | [operator\*](#a48ff8ea4e5b6a0c14a3b7ff923b0c73e) (const [DirectoryEntry](classjuce_1_1DirectoryEntry.html) &e) noexcept |
|  | A convenience operator so that the expression \*it++ works correctly when it is an instance of [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html "Allows iterating over files and folders using C++11 range-for syntax."). |
| [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) | [begin](#af34431f7bddb013e26aa5d927bb3f3dc) (const [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) &it) |
|  | Returns the iterator that was passed in. |
| [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) | [end](#a5050fe52825e9808a414c41cb63f203d) (const [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) &) |
|  | Returns a default-constructed sentinel value. |
| bool | [juce\_isRunningUnderDebugger](#ae392e83888e1d882acc2240a74b5ee67) () noexcept |
| void | [logAssertion](#a909d67434160ef8d07732e6c84c9e527) (const char \*file, int line) noexcept |
| [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a902286e4f50adeda206be1ad00473117) ([OutputStream](classjuce_1_1OutputStream.html) &stream, const [BigInteger](classjuce_1_1BigInteger.html) &value) |
|  | Writes a [BigInteger](classjuce_1_1BigInteger.html "An arbitrarily large integer class.") to an [OutputStream](classjuce_1_1OutputStream.html "The base class for streams that write data to some kind of destination.") as a UTF8 decimal string. |
| template<typename... Types> | |
| void | [ignoreUnused](#a86deae84ff8b95d7e40214a493b3dfe0) (Types &&...) noexcept |
|  | Handy function for avoiding unused variables warning. |
| template<typename Type, size\_t N> | |
| constexpr int | [numElementsInArray](#af55f43e59a0579af844c014471730b02) (Type(&)[N]) noexcept |
|  | Handy function for getting the number of elements in a simple const C array. |
| template<typename Type> | |
| Type | [juce\_hypot](#a9c035fae28919df676315ff52cbe93c5) (Type a, Type b) noexcept |
|  | Using juce\_hypot is easier than dealing with the different types of hypot function that are provided by the various platforms and compilers. |
| template<typename FloatType> | |
| constexpr FloatType | [degreesToRadians](#ad957e52c40058846ec6e4fff1c5d8e10) (FloatType degrees) noexcept |
|  | Converts an angle in degrees to radians. |
| template<typename FloatType> | |
| constexpr FloatType | [radiansToDegrees](#a9f96154c5cf06564d0d38154c0ec4613) (FloatType radians) noexcept |
|  | Converts an angle in radians to degrees. |
| template<typename NumericType> | |
| bool | [juce\_isfinite](#aa261e4b0277682de0a575c1ec59b88c9) (NumericType value) noexcept |
|  | The isfinite() method seems to vary between platforms, so this is a platform-independent function for it. |
| template<typename Type> | |
| constexpr bool | [exactlyEqual](#a4b6bf8164808416cb5c5639b17cb019f) (Type a, Type b) |
|  | Equivalent to operator==, but suppresses float-equality warnings. |
| template<typename Type> | |
| static [Tolerance](classjuce_1_1Tolerance.html)< Type > | [absoluteTolerance](#acb76ddc305daeaea205056a3b306b3b3) (Type tolerance) |
|  | Returns a type deduced [Tolerance](classjuce_1_1Tolerance.html "A class encapsulating both relative and absolute tolerances for use in floating-point comparisons.") object containing only an absolute tolerance. |
| template<typename Type> | |
| static [Tolerance](classjuce_1_1Tolerance.html)< Type > | [relativeTolerance](#a8f7a8f8eb30027d39baaed9ed6c54399) (Type tolerance) |
|  | Returns a type deduced [Tolerance](classjuce_1_1Tolerance.html "A class encapsulating both relative and absolute tolerances for use in floating-point comparisons.") object containing only a relative tolerance. |
| template<typename Type, std::enable\_if\_t< std::is\_floating\_point\_v< Type >, int > = 0> | |
| constexpr bool | [approximatelyEqual](#a304d4714b8f29c2bc0b3981940932a8a) (Type a, Type b, [Tolerance](classjuce_1_1Tolerance.html)< Type > tolerance=[Tolerance](classjuce_1_1Tolerance.html)< Type >{} .withAbsolute(std::numeric\_limits< Type >::min()) .withRelative(std::numeric\_limits< Type >::epsilon())) |
|  | Returns true if the two floating-point numbers are approximately equal. |
| template<typename Type, std::enable\_if\_t<! std::is\_floating\_point\_v< Type >, int > = 0> | |
| constexpr bool | [approximatelyEqual](#a3b94eceb14eb5368f2d1c331c1d56b6e) (Type a, Type b) |
|  | Special case for non-floating-point types that returns true if both are exactly equal. |
| template<typename FloatType> | |
| FloatType | [nextFloatUp](#aaeac2569ed143f39186bbaf5d2aae653) (FloatType value) noexcept |
|  | Returns the next representable value by FloatType in the direction of the largest representable value. |
| template<typename FloatType> | |
| FloatType | [nextFloatDown](#a5fc2512c5778beada279f36095309362) (FloatType value) noexcept |
|  | Returns the next representable value by FloatType in the direction of the lowest representable value. |
| template<typename Type> | |
| constexpr Type | [jmax](#a50060cafc2432519b7611476410dbe22) (Type a, Type b) |
|  | Returns the larger of two values. |
| template<typename Type> | |
| constexpr Type | [jmax](#a4c96c6e2233c7b0440d7e6a117046edc) (Type a, Type b, Type c) |
|  | Returns the larger of three values. |
| template<typename Type> | |
| constexpr Type | [jmax](#a6ae8117ee8b9c194df61fe68c5a66869) (Type a, Type b, Type c, Type d) |
|  | Returns the larger of four values. |
| template<typename Type> | |
| constexpr Type | [jmin](#a31dc5897289f074362c29fe54016f2dd) (Type a, Type b) |
|  | Returns the smaller of two values. |
| template<typename Type> | |
| constexpr Type | [jmin](#a028065db585210e1c375b369804456a6) (Type a, Type b, Type c) |
|  | Returns the smaller of three values. |
| template<typename Type> | |
| constexpr Type | [jmin](#ac9be2bc0aead4393ecb499b05f7b1d15) (Type a, Type b, Type c, Type d) |
|  | Returns the smaller of four values. |
| template<typename Type> | |
| constexpr Type | [jmap](#a3008f211db495b28375125e8ca04f85d) (Type value0To1, Type targetRangeMin, Type targetRangeMax) |
|  | Remaps a normalised value (between 0 and 1) to a target range. |
| template<typename Type> | |
| Type | [jmap](#a176b9aa90d87ebf3760967cebca8f5aa) (Type sourceValue, Type sourceRangeMin, Type sourceRangeMax, Type targetRangeMin, Type targetRangeMax) |
|  | Remaps a value from a source range to a target range. |
| template<typename Type> | |
| Type | [mapToLog10](#a09c2d0f22904529a78f5d169a0191086) (Type value0To1, Type logRangeMin, Type logRangeMax) |
|  | Remaps a normalised value (between 0 and 1) to a logarithmic target range. |
| template<typename Type> | |
| Type | [mapFromLog10](#af87d6630eda15e6f0e91aa816cd5bb64) (Type valueInLogRange, Type logRangeMin, Type logRangeMax) |
|  | Remaps a logarithmic value in a target range to a normalised value (between 0 and 1). |
| template<typename Type, typename Size> | |
| Type | [findMinimum](#ae75dd9513ac3072662e61bc52cc968a3) (const Type \*data, Size numValues) |
|  | Scans an array of values, returning the minimum value that it contains. |
| template<typename Type, typename Size> | |
| Type | [findMaximum](#a9b6e3284a560d05faf38853ad6591b4d) (const Type \*values, Size numValues) |
|  | Scans an array of values, returning the maximum value that it contains. |
| template<typename Type> | |
| void | [findMinAndMax](#a35842fd5760cf0d0062e60fa3b12cdc7) (const Type \*values, int numValues, Type &lowest, Type &highest) |
|  | Scans an array of values, returning the minimum and maximum values that it contains. |
| template<typename Type> | |
| Type | [jlimit](#a595f2864812b76f88ed833402d0dfc93) (Type lowerLimit, Type upperLimit, Type valueToConstrain) noexcept |
|  | Constrains a value to keep it within a given range. |
| template<typename Type1, typename Type2> | |
| bool | [isPositiveAndBelow](#abc30634da20365f6da8973f91b6b1acd) (Type1 valueToTest, Type2 upperLimit) noexcept |
|  | Returns true if a value is at least zero, and also below a specified upper limit. |
| template<typename Type> | |
| bool | [isPositiveAndBelow](#adcfaa5f9cef2ac5f1e245c431190c63d) (int valueToTest, Type upperLimit) noexcept |
| template<typename Type1, typename Type2> | |
| bool | [isPositiveAndNotGreaterThan](#ab1d6f54b421a15286f67a9b737172be8) (Type1 valueToTest, Type2 upperLimit) noexcept |
|  | Returns true if a value is at least zero, and also less than or equal to a specified upper limit. |
| template<typename Type> | |
| bool | [isPositiveAndNotGreaterThan](#aab2533916055ad77f2926aff7170276a) (int valueToTest, Type upperLimit) noexcept |
| template<typename Type> | |
| bool | [isWithin](#a09b8dd16f00407a05e1eef90a3b941b8) (Type a, Type b, Type tolerance) noexcept |
|  | Computes the absolute difference between two values and returns true if it is less than or equal to a given tolerance, otherwise it returns false. |
| template<typename FloatType> | |
| int | [roundToInt](#af0e7f88f33180df5f8f74d53290e11fc) (const FloatType value) noexcept |
|  | Fast floating-point-to-integer conversion. |
| int | [roundToInt](#aff00f85495e6ebea4ed5e370d7b0131b) (int value) noexcept |
| int | [roundToIntAccurate](#a4c1e63265408008585efe6ea3d5c01d2) (double value) noexcept |
|  | Fast floating-point-to-integer conversion. |
| template<typename FloatType> | |
| unsigned int | [truncatePositiveToUnsignedInt](#adb05d0ca90e32746526e36890ac88cd2) (FloatType value) noexcept |
|  | Truncates a positive floating-point number to an unsigned int. |
| template<typename IntegerType> | |
| constexpr bool | [isPowerOfTwo](#ac7b78457a57621ee9894192ebfeeeeeb) (IntegerType value) |
|  | Returns true if the specified integer is a power-of-two. |
| int | [nextPowerOfTwo](#a662705b6a3d6c4ae9aa32cb82525caa3) (int n) noexcept |
|  | Returns the smallest power-of-two which is equal to or greater than the given integer. |
| int | [findHighestSetBit](#a3a831534f193f8d5fae5d9fe5ef7bb9e) ([uint32](#a49503ea465acbe79f78e29642fdee050) n) noexcept |
|  | Returns the index of the highest set bit in a (non-zero) number. |
| constexpr int | [countNumberOfBits](#a8c3287a56d73d7a1120f1d29daa01db6) ([uint32](#a49503ea465acbe79f78e29642fdee050) n) noexcept |
|  | Returns the number of bits in a 32-bit integer. |
| constexpr int | [countNumberOfBits](#ab31876dd216afa752fd1113e1661e964) ([uint64](#a2a831a96019763c93ef9acd9b7d5e975) n) noexcept |
|  | Returns the number of bits in a 64-bit integer. |
| template<typename IntegerType> | |
| IntegerType | [negativeAwareModulo](#ae3f33c2c399f0ce0108bec076cdf005c) (IntegerType dividend, const IntegerType divisor) noexcept |
|  | Performs a modulo operation, but can cope with the dividend being negative. |
| template<typename NumericType> | |
| constexpr NumericType | [square](#a748079a751548275ce9044d0da42f7e6) (NumericType n) noexcept |
|  | Returns the square of its argument. |
| void | [writeLittleEndianBitsInBuffer](#a6c80b46d9434451c9f939e6829b3d8d5) (void \*targetBuffer, [uint32](#a49503ea465acbe79f78e29642fdee050) startBit, [uint32](#a49503ea465acbe79f78e29642fdee050) numBits, [uint32](#a49503ea465acbe79f78e29642fdee050) value) noexcept |
|  | Writes a number of bits into a memory buffer at a given bit index. |
| [uint32](#a49503ea465acbe79f78e29642fdee050) | [readLittleEndianBitsInBuffer](#a179c5bf82e7b36e27654ac16e8912b1e) (const void \*sourceBuffer, [uint32](#a49503ea465acbe79f78e29642fdee050) startBit, [uint32](#a49503ea465acbe79f78e29642fdee050) numBits) noexcept |
|  | Reads a number of bits from a buffer at a given bit index. |
| template<typename T> | |
| constexpr auto | [toUnderlyingType](#a6ac068bd7824576b18ece8f1b4aa63b8) (T t) -> std::enable\_if\_t< std::is\_enum\_v< T >, std::underlying\_type\_t< T > > |
|  | Converts an enum to its underlying integral type. |
| void | [zeromem](#af98f1c01dcdb77b71fbd0c4cab285321) (void \*memory, size\_t numBytes) noexcept |
|  | Fills a block of memory with zeros. |
| template<typename Type> | |
| void | [zerostruct](#a11d8fa1921494e90708d443dea17a1b8) (Type &structure) noexcept |
|  | Overwrites a structure or object with zeros. |
| template<typename Type> | |
| void | [deleteAndZero](#aa4426beeb515d695c582eb4a9f0180ba) (Type &pointer) |
|  | Delete an object pointer, and sets the pointer to null. |
| template<typename Type, typename IntegerType> | |
| Type \* | [snapPointerToAlignment](#af5416d2ea6c2187dca7b5f563a4daba9) (Type \*basePointer, IntegerType alignmentBytes) noexcept |
|  | A handy function to round up a pointer to the nearest multiple of a given number of bytes. |
| template<typename Type1, typename Type2> | |
| int | [getAddressDifference](#a615b02f323ec622a1f8acd9aa481c671) (Type1 \*pointer1, Type2 \*pointer2) noexcept |
|  | A handy function which returns the difference between any two pointers, in bytes. |
| template<class Type> | |
| Type \* | [createCopyIfNotNull](#a05201398bede78f653900dccb99eebb2) (const Type \*objectToCopy) |
|  | If a pointer is non-null, this returns a new copy of the object that it points to, or safely returns nullptr if the pointer is null. |
| template<typename Type> | |
| Type | [readUnaligned](#a86f5ca40c4c6fac5dc67ec865cc32e37) (const void \*srcPtr) noexcept |
|  | A handy function to read un-aligned memory without a performance penalty or bus-error. |
| template<typename Type> | |
| void | [writeUnaligned](#adede49b61948e057e3e6629d33cb0197) (void \*dstPtr, Type value) noexcept |
|  | A handy function to write un-aligned memory without a performance penalty or bus-error. |
| template<typename Type> | |
| Type | [unalignedPointerCast](#aa7136f7df4adeb0b328b6c07d71da3d0) (void \*ptr) noexcept |
|  | Casts a pointer to another type via void\*, which suppresses the cast-align warning which sometimes arises when casting pointers to types with different alignment. |
| template<typename Type> | |
| Type | [unalignedPointerCast](#ab714e8a71bf90948f248f084ad6cca99) (const void \*ptr) noexcept |
|  | Casts a pointer to another type via void\*, which suppresses the cast-align warning which sometimes arises when casting pointers to types with different alignment. |
| template<typename Type, typename IntegerType> | |
| Type \* | [addBytesToPointer](#aa6e677228da99a27ee130c13ff5ff533) (Type \*basePointer, IntegerType bytes) noexcept |
|  | A handy function which adds a number of bytes to any type of pointer and returns the result. |
| template<typename Type, typename IntegerType> | |
| const Type \* | [addBytesToPointer](#ad7537353789c69f982b9cd9c5bb95356) (const Type \*basePointer, IntegerType bytes) noexcept |
|  | A handy function which adds a number of bytes to any type of pointer and returns the result. |
| template<typename T> | |
| std::unique\_ptr< T > | [rawToUniquePtr](#af6c1b0ef25109c6c86fbfb98e7b6d4b7) (T \*ptr) |
|  | Converts an owning raw pointer into a unique\_ptr, deriving the type of the unique\_ptr automatically. |
| template<typename Type> | |
| bool | [operator==](#a1bb1302312cd44949bdb77186fb12e55) (const Type \*object1, const [ReferenceCountedObjectPtr](classjuce_1_1ReferenceCountedObjectPtr.html)< Type > &object2) noexcept |
|  | Compares two ReferenceCountedObjectPtrs. |
| template<typename Type> | |
| bool | [operator!=](#a35bbd966d9c06b181d31780769553a33) (const Type \*object1, const [ReferenceCountedObjectPtr](classjuce_1_1ReferenceCountedObjectPtr.html)< Type > &object2) noexcept |
|  | Compares two ReferenceCountedObjectPtrs. |
| template<typename EnumType, std::enable\_if\_t< std::is\_enum\_v< EnumType >, int > = 0> | |
| constexpr bool | [hasBitValueSet](#a7bd4cc029187aaa569be47716e986f62) (EnumType enumValue, EnumType valueToLookFor) noexcept |
| template<typename EnumType, std::enable\_if\_t< std::is\_enum\_v< EnumType >, int > = 0> | |
| constexpr EnumType | [withBitValueSet](#a194e6c400f585638a866d056970a8dfa) (EnumType enumValue, EnumType valueToAdd) noexcept |
| template<typename EnumType, std::enable\_if\_t< std::is\_enum\_v< EnumType >, int > = 0> | |
| constexpr EnumType | [withBitValueCleared](#a55f4dbbe4a459c608ca6ab0feb9c588f) (EnumType enumValue, EnumType valueToRemove) noexcept |
| template<typename Object, typename OtherObject, typename Member, typename Other> | |
| Object | [withMember](#a8add8f19dbd5fd4d074f384b2f04785d) (Object copy, Member OtherObject::\*member, Other &&value) |
|  | Copies an object, sets one of the copy's members to the specified value, and then returns the copy. |
| template<typename Functor> | |
| static constexpr auto | [toFnPtr](#a12bf86710d742e62065288d8ebd9c8f1) (Functor functor) |
|  | Converts a captureless lambda to its equivalent function pointer type. |
| template<typename Fn> | |
|  | [ScopeGuard](#a4e99cf96b0499edd91437738e829ad92) (Fn) -> ScopeGuard< Fn > |
| template<typename T> | |
| constexpr auto | [named](#ac9a20af8eded331eb1798f2e5474b8bc) (std::string\_view c, T &t) |
|  | Produces a [Named](structjuce_1_1Named.html "Combines an object with a name.") instance that holds a mutable reference. |
| template<typename T> | |
| constexpr auto | [named](#a99a28998dab74f66b95e725f35f91e15) (std::string\_view c, const T &t) |
|  | Produces a [Named](structjuce_1_1Named.html "Combines an object with a name.") instance that holds an immutable reference. |
| template<typename T> | |
| constexpr auto | [serialisationSize](#aca8e40cd650fbc9585cb257428cde2d0) (T &t) -> std::enable\_if\_t< std::is\_integral\_v< T >, [SerialisationSize](structjuce_1_1SerialisationSize.html)< T > > |
|  | Produces a [SerialisationSize](structjuce_1_1SerialisationSize.html "Holds a reference to some kind of size value, used to indicate that an object being marshalled is of ...") instance that holds a mutable reference to a size value. |
| template<typename T> | |
| constexpr auto | [serialisationSize](#a11e1212fd1739c0f9b1bca275b823021) (const T &t) -> std::enable\_if\_t< std::is\_integral\_v< T >, [SerialisationSize](structjuce_1_1SerialisationSize.html)< const T > > |
|  | Produces a [SerialisationSize](structjuce_1_1SerialisationSize.html "Holds a reference to some kind of size value, used to indicate that an object being marshalled is of ...") instance that holds an immutable reference to a size value. |
| [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a5d468822adaff296036837624eb59fc8) ([OutputStream](classjuce_1_1OutputStream.html) &stream, const [MemoryOutputStream](classjuce_1_1MemoryOutputStream.html) &streamToRead) |
|  | Copies all the data that has been written to a [MemoryOutputStream](classjuce_1_1MemoryOutputStream.html "Writes data to an internal memory buffer, which grows as required.") into another stream. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a0db0e2b753a790388827782da4c68422) ([OutputStream](classjuce_1_1OutputStream.html) &stream, int number) |
|  | Writes a number to a stream as 8-bit characters in the default system encoding. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#abd48cf597296af4896c8db28228b3514) ([OutputStream](classjuce_1_1OutputStream.html) &stream, [int64](#a6afa306885ea6220ef17d2a02cfa7f0a) number) |
|  | Writes a number to a stream as 8-bit characters in the default system encoding. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#ae73c0bc4e4d2cb699d0c8cf2d960360b) ([OutputStream](classjuce_1_1OutputStream.html) &stream, double number) |
|  | Writes a number to a stream as 8-bit characters in the default system encoding. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a6dbdfb5139a61581262462b2a0460070) ([OutputStream](classjuce_1_1OutputStream.html) &stream, char character) |
|  | Writes a character to a stream. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a2c9af6f500cc2bf3bb35e291a77265ec) ([OutputStream](classjuce_1_1OutputStream.html) &stream, const char \*text) |
|  | Writes a null-terminated text string to a stream. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#af23ee86be80521a967bb4da6ec0bb31b) ([OutputStream](classjuce_1_1OutputStream.html) &stream, const [MemoryBlock](classjuce_1_1MemoryBlock.html) &data) |
|  | Writes a block of data from a [MemoryBlock](classjuce_1_1MemoryBlock.html "A class to hold a resizable block of raw data.") to a stream. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#ada286abc698b6fdcd2f1f2bcf5706246) ([OutputStream](classjuce_1_1OutputStream.html) &stream, const [File](classjuce_1_1File.html) &fileToRead) |
|  | Writes the contents of a file to a stream. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#afc105b476f16de8073a46cb862d74d59) ([OutputStream](classjuce_1_1OutputStream.html) &stream, [InputStream](classjuce_1_1InputStream.html) &streamToRead) |
|  | Writes the complete contents of an input stream to an output stream. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a09a981b75c7ca1b7d6b436d90679c122) ([OutputStream](classjuce_1_1OutputStream.html) &stream, const [NewLine](classjuce_1_1NewLine.html) &) |
|  | Writes a new-line to a stream. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) | [translate](#a97b2b763d68a551e4fa5c26682920e20) (const [String](classjuce_1_1String.html) &stringLiteral) |
|  | Uses the [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.") class to translate the given string literal. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) | [translate](#a5fe88cd746ea1e57122dcb3f64a31921) (const char \*stringLiteral) |
|  | Uses the [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.") class to translate the given string literal. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) | [translate](#a46517e436325fce241b044821dbd52bc) ([CharPointer\_UTF8](classjuce_1_1CharPointer__UTF8.html) stringLiteral) |
|  | Uses the [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.") class to translate the given string literal. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) | [translate](#ae08d5cd988edb49dcd78f0fc2076b568) (const [String](classjuce_1_1String.html) &stringLiteral, const [String](classjuce_1_1String.html) &resultIfNotFound) |
|  | Uses the [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.") class to translate the given string literal. |
| [String](classjuce_1_1String.html) & | [operator<<](#ab79103697d4a4d1dafe420eff727346f) ([String](classjuce_1_1String.html) &string1, const [NewLine](classjuce_1_1NewLine.html) &) |
|  | Writes a new-line sequence to a string. |
| [String](classjuce_1_1String.html) & | [operator+=](#aefe8ccb7cb54abab7c0827a2fc4aa4e1) ([String](classjuce_1_1String.html) &s, const [NewLine](classjuce_1_1NewLine.html) &) |
| [String](classjuce_1_1String.html) | [operator+](#ac679070c4894a0aa10c5ff5a997b8a15) (const [NewLine](classjuce_1_1NewLine.html) &, const [NewLine](classjuce_1_1NewLine.html) &) |
| [String](classjuce_1_1String.html) | [operator+](#aaad4dbe4f98796821e7f74514ca2e94c) ([String](classjuce_1_1String.html) s, const [NewLine](classjuce_1_1NewLine.html) &) |
| [String](classjuce_1_1String.html) | [operator+](#a55b054ac92cf81409f24faf35eb8881e) (const [NewLine](classjuce_1_1NewLine.html) &, [String](classjuce_1_1String.html) s) |
| [String](classjuce_1_1String.html) | [operator+](#a9120761182f865484404fd7e67257a97) (const [NewLine](classjuce_1_1NewLine.html) &, const char \*s) |
| [String](classjuce_1_1String.html) | [operator+](#a6ade05fc7acba309160200210ebc38d7) (const char \*s, const [NewLine](classjuce_1_1NewLine.html) &) |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#a693ce57b5b48d3e5bed16c9a0c455ab5) (const char \*string1, const [String](classjuce_1_1String.html) &string2) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#a60de4ca35c333b9234ad5963caeacb15) (const wchar\_t \*string1, const [String](classjuce_1_1String.html) &string2) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#a4b9d1bf3633958dfb1ce9897da0bae6d) (char string1, const [String](classjuce_1_1String.html) &string2) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#a1f87cb342e7862e860c66b9646d33fd6) (wchar\_t string1, const [String](classjuce_1_1String.html) &string2) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#a5dda3c9fdab2593252a365c7532c2d2b) ([String](classjuce_1_1String.html) string1, const [String](classjuce_1_1String.html) &string2) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#aabbdc34c40fa783d545299e312db6444) ([String](classjuce_1_1String.html) string1, const char \*string2) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#a3492bbd45dfdce08e13a68621fdc66ee) ([String](classjuce_1_1String.html) string1, const wchar\_t \*string2) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#aa5a0271a0ad019651cf92c30b03f5c88) ([String](classjuce_1_1String.html) string1, const std::string &string2) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#a1d5387f9690299bbe41901d380c9319f) ([String](classjuce_1_1String.html) string1, char characterToAppend) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#aa50a909572f40aa1704ffdeefc411b65) ([String](classjuce_1_1String.html) string1, wchar\_t characterToAppend) |
|  | Concatenates two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#ab732ef32f5380bb6f71b50f0f54cab04) ([String](classjuce_1_1String.html) &string1, char characterToAppend) |
|  | Appends a character at the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a59396ef65f911242c2d453e0a01b94a5) ([String](classjuce_1_1String.html) &string1, wchar\_t characterToAppend) |
|  | Appends a character at the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#af5f659b6f3df3f728118998578b9ef0d) ([String](classjuce_1_1String.html) &string1, const char \*string2) |
|  | Appends a string to the end of the first one. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a22b968e752dc2bce433b2e7fd29f4831) ([String](classjuce_1_1String.html) &string1, const wchar\_t \*string2) |
|  | Appends a string to the end of the first one. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a1de9cd5b43eb8ec14c09d90a80b42ffa) ([String](classjuce_1_1String.html) &string1, const [String](classjuce_1_1String.html) &string2) |
|  | Appends a string to the end of the first one. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#aa72b94fadd57a1f182838a9ad2f9b911) ([String](classjuce_1_1String.html) &string1, [StringRef](classjuce_1_1StringRef.html) string2) |
|  | Appends a string to the end of the first one. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#ab5f20669c26824fcf47f371ee4b5608f) ([String](classjuce_1_1String.html) &string1, const std::string &string2) |
|  | Appends a string to the end of the first one. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a31dd3a0a1f5cb67345b54a9662a68f9a) ([String](classjuce_1_1String.html) &string1, [uint8](#ae9bc0769033f3a8baf7195c633eb2789) number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a37a4b23de9caef4832b546cacc417bb6) ([String](classjuce_1_1String.html) &string1, short number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a0998ecaeb739c3de04da82eedac5a7d5) ([String](classjuce_1_1String.html) &string1, int number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a45f5e9deeb5698e74d68622bb1694a61) ([String](classjuce_1_1String.html) &string1, long number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#aea89da26999abf19120c24ad473047e4) ([String](classjuce_1_1String.html) &string1, unsigned long number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#aa2626f92d03814317e1a652f265bfefc) ([String](classjuce_1_1String.html) &string1, [int64](#a6afa306885ea6220ef17d2a02cfa7f0a) number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a9851983724ff16f06f13f773996aea6d) ([String](classjuce_1_1String.html) &string1, [uint64](#a2a831a96019763c93ef9acd9b7d5e975) number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a8bfacd33051485bd3c97847aa6b548f3) ([String](classjuce_1_1String.html) &string1, float number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#ac2e8862ba6c574ad1cd795b8f031ff7d) ([String](classjuce_1_1String.html) &string1, double number) |
|  | Appends a decimal number to the end of a string. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator==](#ad1341b8f4054a1bfae16927f1739976d) (const [String](classjuce_1_1String.html) &string1, const [String](classjuce_1_1String.html) &string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator==](#a6cb464853bb21e94a4eac7d6f7bd1338) (const [String](classjuce_1_1String.html) &string1, const char \*string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator==](#a1c0311273a940894b5220f84ef6aa294) (const [String](classjuce_1_1String.html) &string1, const wchar\_t \*string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator==](#a5b9c642e7640cb695ffd6a1714602d3f) (const [String](classjuce_1_1String.html) &string1, [CharPointer\_UTF8](classjuce_1_1CharPointer__UTF8.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator==](#a8bb58f14722dba1042e5b359c895a970) (const [String](classjuce_1_1String.html) &string1, [CharPointer\_UTF16](classjuce_1_1CharPointer__UTF16.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator==](#ac547fe19b2903aef91b841318b71f018) (const [String](classjuce_1_1String.html) &string1, [CharPointer\_UTF32](classjuce_1_1CharPointer__UTF32.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator!=](#a6de607e3c400c5ff961ca8aa47f1b644) (const [String](classjuce_1_1String.html) &string1, const [String](classjuce_1_1String.html) &string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator!=](#a9359c791f86af78f6aec3f59fe302100) (const [String](classjuce_1_1String.html) &string1, const char \*string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator!=](#a3202120ab24e58c7a8b55f860c0e0661) (const [String](classjuce_1_1String.html) &string1, const wchar\_t \*string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator!=](#a778495114c79d214eb9e2781805dee67) (const [String](classjuce_1_1String.html) &string1, [CharPointer\_UTF8](classjuce_1_1CharPointer__UTF8.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator!=](#a10f126abceb06dc94cdd184fddee45e1) (const [String](classjuce_1_1String.html) &string1, [CharPointer\_UTF16](classjuce_1_1CharPointer__UTF16.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator!=](#aa17c4f149b9c8fe48d2ccd96d1b4590c) (const [String](classjuce_1_1String.html) &string1, [CharPointer\_UTF32](classjuce_1_1CharPointer__UTF32.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| template<class traits> | |
| std::basic\_ostream< char, traits > &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a158561f9ae3601a004fc774a1a441eb6) (std::basic\_ostream< char, traits > &stream, const [String](classjuce_1_1String.html) &stringToWrite) |
|  | This operator allows you to write a juce [String](classjuce_1_1String.html "The JUCE String class!") directly to std output streams. |
| template<class traits> | |
| std::basic\_ostream< wchar\_t, traits > &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#ae3f7428e837901a3a6930f367408a601) (std::basic\_ostream< wchar\_t, traits > &stream, const [String](classjuce_1_1String.html) &stringToWrite) |
|  | This operator allows you to write a juce [String](classjuce_1_1String.html "The JUCE String class!") directly to std output streams. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#ab8fe7921b0d87c4e1212258284672858) ([OutputStream](classjuce_1_1OutputStream.html) &stream, const [String](classjuce_1_1String.html) &stringToWrite) |
|  | Writes a string to an [OutputStream](classjuce_1_1OutputStream.html "The base class for streams that write data to some kind of destination.") as UTF8. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#a5f3d33de19e61787189b0db7e7fd0de5) ([OutputStream](classjuce_1_1OutputStream.html) &stream, [StringRef](classjuce_1_1StringRef.html) stringToWrite) |
|  | Writes a string to an [OutputStream](classjuce_1_1OutputStream.html "The base class for streams that write data to some kind of destination.") as UTF8. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator==](#a250f88483f9b95ad8b13a7e68c6203b5) (const [String](classjuce_1_1String.html) &string1, [StringRef](classjuce_1_1StringRef.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator!=](#ad0673d53b1d8a446b454ef0f9cfdc69c) (const [String](classjuce_1_1String.html) &string1, [StringRef](classjuce_1_1StringRef.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<](#ad266b7ee7bdd7d00f8382752fe6a567a) (const [String](classjuce_1_1String.html) &string1, [StringRef](classjuce_1_1StringRef.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<=](#a984db7a7a33151175ef02b5c703fbe35) (const [String](classjuce_1_1String.html) &string1, [StringRef](classjuce_1_1StringRef.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator>](#a9e34ca9d9bea2f23627f433f90330cd9) (const [String](classjuce_1_1String.html) &string1, [StringRef](classjuce_1_1StringRef.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator>=](#ab4f93b239046b29da094eb2d3cb624a1) (const [String](classjuce_1_1String.html) &string1, [StringRef](classjuce_1_1StringRef.html) string2) noexcept |
|  | Case-sensitive comparison of two strings. |
| [String](classjuce_1_1String.html) | [operator+](#a3b582865a8e5e5d2416300bde6c9ffca) ([String](classjuce_1_1String.html) s1, [StringRef](classjuce_1_1StringRef.html) s2) |
| [String](classjuce_1_1String.html) | [operator+](#a53ffddb02ab80ec7a3c0133a86579914) ([StringRef](classjuce_1_1StringRef.html) s1, const [String](classjuce_1_1String.html) &s2) |
| [String](classjuce_1_1String.html) | [operator+](#a6f644b835cf235ad2fbd2386253fee1e) (const char \*s1, [StringRef](classjuce_1_1StringRef.html) s2) |
| [String](classjuce_1_1String.html) | [operator+](#a2280aaed7f1d5b2855709e74f6db80aa) ([StringRef](classjuce_1_1StringRef.html) s1, const char \*s2) |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator==](#ad36cfec9531da848354ad516590492ac) ([RelativeTime](classjuce_1_1RelativeTime.html) t1, [RelativeTime](classjuce_1_1RelativeTime.html) t2) noexcept |
|  | Compares two RelativeTimes. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator!=](#aca78625d2922457d73a4448c44035f92) ([RelativeTime](classjuce_1_1RelativeTime.html) t1, [RelativeTime](classjuce_1_1RelativeTime.html) t2) noexcept |
|  | Compares two RelativeTimes. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator>](#ae8e5d29e823fbb9871432cc34b88b218) ([RelativeTime](classjuce_1_1RelativeTime.html) t1, [RelativeTime](classjuce_1_1RelativeTime.html) t2) noexcept |
|  | Compares two RelativeTimes. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<](#a67799fa9a8d307faa7e58ad9d802fdaf) ([RelativeTime](classjuce_1_1RelativeTime.html) t1, [RelativeTime](classjuce_1_1RelativeTime.html) t2) noexcept |
|  | Compares two RelativeTimes. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator>=](#a203b595a9020a28c33e44be332274096) ([RelativeTime](classjuce_1_1RelativeTime.html) t1, [RelativeTime](classjuce_1_1RelativeTime.html) t2) noexcept |
|  | Compares two RelativeTimes. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<=](#a54aa8688c7967868303570a16ee635e5) ([RelativeTime](classjuce_1_1RelativeTime.html) t1, [RelativeTime](classjuce_1_1RelativeTime.html) t2) noexcept |
|  | Compares two RelativeTimes. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [RelativeTime](classjuce_1_1RelativeTime.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator+](#a967d179c33bb98ac3643fbc419061b23) ([RelativeTime](classjuce_1_1RelativeTime.html) t1, [RelativeTime](classjuce_1_1RelativeTime.html) t2) noexcept |
|  | Adds two RelativeTimes together. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [RelativeTime](classjuce_1_1RelativeTime.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator-](#aea4bee6df547aeae9ae0c0955d8472d9) ([RelativeTime](classjuce_1_1RelativeTime.html) t1, [RelativeTime](classjuce_1_1RelativeTime.html) t2) noexcept |
|  | Subtracts two RelativeTimes. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [Time](classjuce_1_1Time.html) | [operator+](#ae8b504d057b29c60e77ba3a84872dbef) ([Time](classjuce_1_1Time.html) time, [RelativeTime](classjuce_1_1RelativeTime.html) delta) noexcept |
|  | Adds a [RelativeTime](classjuce_1_1RelativeTime.html "A relative measure of time.") to a [Time](classjuce_1_1Time.html "Holds an absolute date and time."). |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [Time](classjuce_1_1Time.html) | [operator+](#a648859a74925a128199c4e40792d8810) ([RelativeTime](classjuce_1_1RelativeTime.html) delta, [Time](classjuce_1_1Time.html) time) noexcept |
|  | Adds a [RelativeTime](classjuce_1_1RelativeTime.html "A relative measure of time.") to a [Time](classjuce_1_1Time.html "Holds an absolute date and time."). |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [Time](classjuce_1_1Time.html) | [operator-](#a8f9d08c0a809984d0df2077ae0fb8d33) ([Time](classjuce_1_1Time.html) time, [RelativeTime](classjuce_1_1RelativeTime.html) delta) noexcept |
|  | Subtracts a [RelativeTime](classjuce_1_1RelativeTime.html "A relative measure of time.") from a [Time](classjuce_1_1Time.html "Holds an absolute date and time."). |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [RelativeTime](classjuce_1_1RelativeTime.html) | [operator-](#ab7574a6c03e438aa9fe71f4d8c299072) ([Time](classjuce_1_1Time.html) time1, [Time](classjuce_1_1Time.html) time2) noexcept |
|  | Returns the relative time difference between two times. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator==](#af03374b1b59e4e2afc6d2b24bf349289) ([Time](classjuce_1_1Time.html) time1, [Time](classjuce_1_1Time.html) time2) noexcept |
|  | Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator!=](#ae44d05fc95206454ee481c03455d2917) ([Time](classjuce_1_1Time.html) time1, [Time](classjuce_1_1Time.html) time2) noexcept |
|  | Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator<](#ac1df937f7964338030ffe0e94fb91008) ([Time](classjuce_1_1Time.html) time1, [Time](classjuce_1_1Time.html) time2) noexcept |
|  | Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator<=](#a561259a28bcda81a9d3438ed23da2a3e) ([Time](classjuce_1_1Time.html) time1, [Time](classjuce_1_1Time.html) time2) noexcept |
|  | Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator>](#a02169c359e5baa4e4f795fbedc72ffb5) ([Time](classjuce_1_1Time.html) time1, [Time](classjuce_1_1Time.html) time2) noexcept |
|  | Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool | [operator>=](#ab6708a3db7eecff27ac5ffd603aba19a) ([Time](classjuce_1_1Time.html) time1, [Time](classjuce_1_1Time.html) time2) noexcept |
|  | Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects. |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > | [parseXML](#a82892a02eb9a14f94343ca04127dd15a) (const [String](classjuce_1_1String.html) &textToParse) |
|  | Attempts to parse some XML text, returning a new [XmlElement](classjuce_1_1XmlElement.html "Used to build a tree of elements representing an XML document.") if it was valid. |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > | [parseXML](#a4be908974e233739c77a3344e1b739b6) (const [File](classjuce_1_1File.html) &fileToParse) |
|  | Attempts to parse some XML text, returning a new [XmlElement](classjuce_1_1XmlElement.html "Used to build a tree of elements representing an XML document.") if it was valid. |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > | [parseXMLIfTagMatches](#a48abcf0c2a1a15bfc54c2aeb17008a5c) (const [String](classjuce_1_1String.html) &textToParse, [StringRef](classjuce_1_1StringRef.html) requiredTag) |
|  | Does an inexpensive check to see whether the top-level element has the given tag name, and if that's true, does a full parse and returns the result. |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > | [parseXMLIfTagMatches](#aa0a4f86e14299e6215bee1d2e8e3b747) (const [File](classjuce_1_1File.html) &fileToParse, [StringRef](classjuce_1_1StringRef.html) requiredTag) |
|  | Does an inexpensive check to see whether the top-level element has the given tag name, and if that's true, does a full parse and returns the result. |
| [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [operator<<](#adbbf2f456669ab281ae391f5885a3574) ([OutputStream](classjuce_1_1OutputStream.html) &, const [Value](classjuce_1_1Value.html) &) |
|  | Writes a [Value](classjuce_1_1Value.html "Represents a shared variant value.") to an [OutputStream](classjuce_1_1OutputStream.html "The base class for streams that write data to some kind of destination.") as a UTF8 string. |
| template<typename Type> | |
| [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > [JUCE\_VECTOR\_CALLTYPE](juce__dsp_8h.html#a42cc6e3db83b3e5c1af99584468727c8) | [jmin](#afbf068935458f1ec010ed77373bdef7b) ([dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > a, [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > b) |
| template<typename Type> | |
| [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > [JUCE\_VECTOR\_CALLTYPE](juce__dsp_8h.html#a42cc6e3db83b3e5c1af99584468727c8) | [jmax](#ac39f6439256df02d5446f44898883f23) ([dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > a, [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > b) |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [initialiseJuce\_GUI](#abac2a739209bc13fa62d36ce7046296b) () |
|  | Initialises JUCE's GUI classes. |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [shutdownJuce\_GUI](#ab0d9abe3f0cc7996a55f23a582118269) () |
|  | Clears up any static data being used by JUCE's GUI classes. |
| [uint32](#a49503ea465acbe79f78e29642fdee050) | [maskPixelComponents](#aca2bc20510f150955470ee132a2a1155) ([uint32](#a49503ea465acbe79f78e29642fdee050) [x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e)) noexcept |
| [uint32](#a49503ea465acbe79f78e29642fdee050) | [clampPixelComponents](#a6b867f857c1156bd19e3dca69c694827) ([uint32](#a49503ea465acbe79f78e29642fdee050) [x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e)) noexcept |
| template<typename ValueType> | |
| [Point](classjuce_1_1Point.html)< ValueType > | [operator\*](#a696da8e81a88b120c07e357d2af57dc5) (ValueType value, [Point](classjuce_1_1Point.html)< ValueType > p) noexcept |
|  | Multiplies the point's coordinates by a scalar value. |
| [Image](classjuce_1_1Image.html) | [createSnapshotOfNativeWindow](#acc5259ea9ba7f803ba13053a5477d966) (void \*nativeWindowHandle) |
| constexpr [Grid::Px](structjuce_1_1Grid_1_1Px.html) | [operator""\_px](#abeec51cf42e0d9fb19412184363cd4b7) (long double px) |
| constexpr [Grid::Px](structjuce_1_1Grid_1_1Px.html) | [operator""\_px](#a31a3bfa34b26cd3eedb2c374e113dca3) (unsigned long long px) |
| constexpr [Grid::Fr](structjuce_1_1Grid_1_1Fr.html) | [operator""\_fr](#a2675a9f9602d55e899191134e6f91e7c) (unsigned long long fr) |
| bool | [juce\_handleXEmbedEvent](#ad535703752ea2699450fec1a2628cc61) ([ComponentPeer](classjuce_1_1ComponentPeer.html) \*, void \*) |
| unsigned long | [juce\_getCurrentFocusWindow](#a72b68ae7aeb48653ca024ff8af4cbdca) ([ComponentPeer](classjuce_1_1ComponentPeer.html) \*) |
| std::unique\_ptr< [LowLevelGraphicsContext](classjuce_1_1LowLevelGraphicsContext.html) > | [createOpenGLGraphicsContext](#a2f83f8aa874b41e3bf7cdd9d3d60bf17) ([OpenGLContext](classjuce_1_1OpenGLContext.html) &, int width, int height) |
|  | Creates a graphics context object that will render into the given OpenGL target. |
| std::unique\_ptr< [LowLevelGraphicsContext](classjuce_1_1LowLevelGraphicsContext.html) > | [createOpenGLGraphicsContext](#aae10dda0d7d7579aef08f3f3a9294bdb) ([OpenGLContext](classjuce_1_1OpenGLContext.html) &, [OpenGLFrameBuffer](classjuce_1_1OpenGLFrameBuffer.html) &) |
|  | Creates a graphics context object that will render into the given OpenGL framebuffer. |
| std::unique\_ptr< [LowLevelGraphicsContext](classjuce_1_1LowLevelGraphicsContext.html) > | [createOpenGLGraphicsContext](#a5dce4fa65ec0c5c4fad26b3151321634) ([OpenGLContext](classjuce_1_1OpenGLContext.html) &, unsigned int frameBufferID, int width, int height) |
|  | Creates a graphics context object that will render into the given OpenGL framebuffer, with the given size. |

|  |  |
| --- | --- |
| Variables | |
| constexpr auto | [nullopt](#aebb887cc284a1bc40eefa575829e55f5) = std::nullopt |
| constexpr auto | [dynamicExtent](#a20b0a0e3a9eba45b391953ac4ee01038) = std::numeric\_limits<size\_t>::max() |
| [NewLine](classjuce_1_1NewLine.html) | [newLine](#a1e521070d5f94acc557d17634fc2cabe) |
|  | A predefined object representing a new-line, which can be written to a string or stream. |

## Typedef Documentation

## [◆](#a93e7e971f9fc6c8526ff711707ab68eb)AudioSampleBuffer

|  |
| --- |
| using [juce::AudioSampleBuffer](#a93e7e971f9fc6c8526ff711707ab68eb) = [AudioBuffer](classjuce_1_1AudioBuffer.html)<float> |

A multi-channel buffer of 32-bit floating point audio samples.

This type is here for backwards compatibility with the older [AudioSampleBuffer](#a93e7e971f9fc6c8526ff711707ab68eb "A multi-channel buffer of 32-bit floating point audio samples.") class, which was fixed for 32-bit data, but is otherwise the same as the new templated [AudioBuffer](classjuce_1_1AudioBuffer.html "A multi-channel buffer containing floating point audio samples.") class.

See also
:   [AudioBuffer](classjuce_1_1AudioBuffer.html "A multi-channel buffer containing floating point audio samples.")

## [◆](#a46f9ac85b2a1b8f5ede1bd712723f9fe)MidiKeyboardStateListener

|  |
| --- |
| using [juce::MidiKeyboardStateListener](#a46f9ac85b2a1b8f5ede1bd712723f9fe) = [MidiKeyboardState::Listener](classjuce_1_1MidiKeyboardState_1_1Listener.html) |

## [◆](#ae1f9c24a2aaf1f80e2cc3f496e44d7f5)WindowedSincInterpolator

|  |
| --- |
| using [juce::WindowedSincInterpolator](#ae1f9c24a2aaf1f80e2cc3f496e44d7f5) = [Interpolators::WindowedSinc](classjuce_1_1Interpolators.html#a553320993cde68d4ef80e685c39ad10a) |

An interpolator for resampling a stream of floats using high order windowed (hann) sinc interpolation, recommended for high quality resampling.

Note that the resampler is stateful, so when there's a break in the continuity of the input stream you're feeding it, you should call reset() before feeding it any new data. And like with any other stateful filter, if you're resampling multiple channels, make sure each one uses its own [WindowedSincInterpolator](#ae1f9c24a2aaf1f80e2cc3f496e44d7f5 "An interpolator for resampling a stream of floats using high order windowed (hann) sinc interpolation...") object.

See also
:   [GenericInterpolator](classjuce_1_1GenericInterpolator.html "An interpolator base class for resampling streams of floats.")
:   [LagrangeInterpolator](#a6693e6b8df635d6c6bd8d7bf3ccc72a3 "An interpolator for resampling a stream of floats using 4-point lagrange interpolation."), [CatmullRomInterpolator](#af50be3beb912ba5d4a4dc9b02a0845f0 "An interpolator for resampling a stream of floats using Catmull-Rom interpolation."), [LinearInterpolator](#aaf377930f58a776a6fa0cd67faadc768 "An interpolator for resampling a stream of floats using linear interpolation."), [ZeroOrderHoldInterpolator](#a6dceea50807d553c1d057ea51c2b0a7c "An interpolator for resampling a stream of floats using zero order hold interpolation.")

## [◆](#a6693e6b8df635d6c6bd8d7bf3ccc72a3)LagrangeInterpolator

|  |
| --- |
| using [juce::LagrangeInterpolator](#a6693e6b8df635d6c6bd8d7bf3ccc72a3) = [Interpolators::Lagrange](classjuce_1_1Interpolators.html#a71d61b2dc85961bb1eb49ed4fa9aabc8) |

An interpolator for resampling a stream of floats using 4-point lagrange interpolation.

Note that the resampler is stateful, so when there's a break in the continuity of the input stream you're feeding it, you should call reset() before feeding it any new data. And like with any other stateful filter, if you're resampling multiple channels, make sure each one uses its own [LagrangeInterpolator](#a6693e6b8df635d6c6bd8d7bf3ccc72a3 "An interpolator for resampling a stream of floats using 4-point lagrange interpolation.") object.

See also
:   [GenericInterpolator](classjuce_1_1GenericInterpolator.html "An interpolator base class for resampling streams of floats.")
:   [CatmullRomInterpolator](#af50be3beb912ba5d4a4dc9b02a0845f0 "An interpolator for resampling a stream of floats using Catmull-Rom interpolation."), [WindowedSincInterpolator](#ae1f9c24a2aaf1f80e2cc3f496e44d7f5 "An interpolator for resampling a stream of floats using high order windowed (hann) sinc interpolation..."), [LinearInterpolator](#aaf377930f58a776a6fa0cd67faadc768 "An interpolator for resampling a stream of floats using linear interpolation."), [ZeroOrderHoldInterpolator](#a6dceea50807d553c1d057ea51c2b0a7c "An interpolator for resampling a stream of floats using zero order hold interpolation.")

## [◆](#af50be3beb912ba5d4a4dc9b02a0845f0)CatmullRomInterpolator

|  |
| --- |
| using [juce::CatmullRomInterpolator](#af50be3beb912ba5d4a4dc9b02a0845f0) = [Interpolators::CatmullRom](classjuce_1_1Interpolators.html#ad61ba940da9728b999056c3b36643692) |

An interpolator for resampling a stream of floats using Catmull-Rom interpolation.

Note that the resampler is stateful, so when there's a break in the continuity of the input stream you're feeding it, you should call reset() before feeding it any new data. And like with any other stateful filter, if you're resampling multiple channels, make sure each one uses its own [CatmullRomInterpolator](#af50be3beb912ba5d4a4dc9b02a0845f0 "An interpolator for resampling a stream of floats using Catmull-Rom interpolation.") object.

See also
:   [GenericInterpolator](classjuce_1_1GenericInterpolator.html "An interpolator base class for resampling streams of floats.")
:   [LagrangeInterpolator](#a6693e6b8df635d6c6bd8d7bf3ccc72a3 "An interpolator for resampling a stream of floats using 4-point lagrange interpolation."), [WindowedSincInterpolator](#ae1f9c24a2aaf1f80e2cc3f496e44d7f5 "An interpolator for resampling a stream of floats using high order windowed (hann) sinc interpolation..."), [LinearInterpolator](#aaf377930f58a776a6fa0cd67faadc768 "An interpolator for resampling a stream of floats using linear interpolation."), [ZeroOrderHoldInterpolator](#a6dceea50807d553c1d057ea51c2b0a7c "An interpolator for resampling a stream of floats using zero order hold interpolation.")

## [◆](#aaf377930f58a776a6fa0cd67faadc768)LinearInterpolator

|  |
| --- |
| using [juce::LinearInterpolator](#aaf377930f58a776a6fa0cd67faadc768) = [Interpolators::Linear](classjuce_1_1Interpolators.html#a99b79b8cdfdd6601bbce76e907b70845) |

An interpolator for resampling a stream of floats using linear interpolation.

Note that the resampler is stateful, so when there's a break in the continuity of the input stream you're feeding it, you should call reset() before feeding it any new data. And like with any other stateful filter, if you're resampling multiple channels, make sure each one uses its own [LinearInterpolator](#aaf377930f58a776a6fa0cd67faadc768 "An interpolator for resampling a stream of floats using linear interpolation.") object.

See also
:   [GenericInterpolator](classjuce_1_1GenericInterpolator.html "An interpolator base class for resampling streams of floats.")
:   [LagrangeInterpolator](#a6693e6b8df635d6c6bd8d7bf3ccc72a3 "An interpolator for resampling a stream of floats using 4-point lagrange interpolation."), [CatmullRomInterpolator](#af50be3beb912ba5d4a4dc9b02a0845f0 "An interpolator for resampling a stream of floats using Catmull-Rom interpolation."), [WindowedSincInterpolator](#ae1f9c24a2aaf1f80e2cc3f496e44d7f5 "An interpolator for resampling a stream of floats using high order windowed (hann) sinc interpolation..."), [ZeroOrderHoldInterpolator](#a6dceea50807d553c1d057ea51c2b0a7c "An interpolator for resampling a stream of floats using zero order hold interpolation.")

## [◆](#a6dceea50807d553c1d057ea51c2b0a7c)ZeroOrderHoldInterpolator

|  |
| --- |
| using [juce::ZeroOrderHoldInterpolator](#a6dceea50807d553c1d057ea51c2b0a7c) = [Interpolators::ZeroOrderHold](classjuce_1_1Interpolators.html#a20246ba81ee063fea3a8809813982b98) |

An interpolator for resampling a stream of floats using zero order hold interpolation.

Note that the resampler is stateful, so when there's a break in the continuity of the input stream you're feeding it, you should call reset() before feeding it any new data. And like with any other stateful filter, if you're resampling multiple channels, make sure each one uses its own [ZeroOrderHoldInterpolator](#a6dceea50807d553c1d057ea51c2b0a7c "An interpolator for resampling a stream of floats using zero order hold interpolation.") object.

See also
:   [GenericInterpolator](classjuce_1_1GenericInterpolator.html "An interpolator base class for resampling streams of floats.")
:   [LagrangeInterpolator](#a6693e6b8df635d6c6bd8d7bf3ccc72a3 "An interpolator for resampling a stream of floats using 4-point lagrange interpolation."), [CatmullRomInterpolator](#af50be3beb912ba5d4a4dc9b02a0845f0 "An interpolator for resampling a stream of floats using Catmull-Rom interpolation."), [WindowedSincInterpolator](#ae1f9c24a2aaf1f80e2cc3f496e44d7f5 "An interpolator for resampling a stream of floats using high order windowed (hann) sinc interpolation..."), [LinearInterpolator](#aaf377930f58a776a6fa0cd67faadc768 "An interpolator for resampling a stream of floats using linear interpolation.")

## [◆](#a9ae16244dda62ba3b1105ca6ccefe05a)LinearSmoothedValue

template<typename FloatType>

|  |
| --- |
| using [juce::LinearSmoothedValue](#a9ae16244dda62ba3b1105ca6ccefe05a) = [SmoothedValue](classjuce_1_1SmoothedValue.html) <FloatType, [ValueSmoothingTypes::Linear](structjuce_1_1ValueSmoothingTypes_1_1Linear.html)> |

## [◆](#a89305a903cf3cc8e997c35bd03f20ff7)ThreadSafeListenerList

template<typename ListenerClass>

|  |
| --- |
| using [juce::ThreadSafeListenerList](#a89305a903cf3cc8e997c35bd03f20ff7) = [ListenerList](classjuce_1_1ListenerList.html)<ListenerClass, [Array](classjuce_1_1Array.html)<ListenerClass\*, [CriticalSection](classjuce_1_1CriticalSection.html)>> |

A thread safe version of the [ListenerList](classjuce_1_1ListenerList.html "Holds a set of objects and can invoke a member function callback on each object in the set with a sin...") class.

See also
:   [ListenerList](classjuce_1_1ListenerList.html "Holds a set of objects and can invoke a member function callback on each object in the set with a sin..."), [LightweightListenerList](classjuce_1_1LightweightListenerList.html "A lightweight version of the ListenerList that doesn't provide any guarantees when mutating the list ...")

## [◆](#adc6871d87e277bac1bc551ec010e76a3)Nullopt

|  |
| --- |
| using [juce::Nullopt](#adc6871d87e277bac1bc551ec010e76a3) = std::nullopt\_t |

## [◆](#a8e813bb68bb4ad638d355fe41e9fcfe3)int8

|  |
| --- |
| using [juce::int8](#a8e813bb68bb4ad638d355fe41e9fcfe3) = signed char |

A platform-independent 8-bit signed integer type.

## [◆](#ae9bc0769033f3a8baf7195c633eb2789)uint8

|  |
| --- |
| using [juce::uint8](#ae9bc0769033f3a8baf7195c633eb2789) = unsigned char |

A platform-independent 8-bit unsigned integer type.

## [◆](#a55ed36ae2f7b3e8398e15d983f692f53)int16

|  |
| --- |
| using [juce::int16](#a55ed36ae2f7b3e8398e15d983f692f53) = signed short |

A platform-independent 16-bit signed integer type.

## [◆](#a271a58626ca6e9b8c4e0e6d70f4f197b)uint16

|  |
| --- |
| using [juce::uint16](#a271a58626ca6e9b8c4e0e6d70f4f197b) = unsigned short |

A platform-independent 16-bit unsigned integer type.

## [◆](#ab1a8c446c6e1cd3e4bd845b255c0eade)int32

|  |
| --- |
| using [juce::int32](#ab1a8c446c6e1cd3e4bd845b255c0eade) = signed int |

A platform-independent 32-bit signed integer type.

## [◆](#a49503ea465acbe79f78e29642fdee050)uint32

|  |
| --- |
| using [juce::uint32](#a49503ea465acbe79f78e29642fdee050) = unsigned int |

A platform-independent 32-bit unsigned integer type.

## [◆](#a6afa306885ea6220ef17d2a02cfa7f0a)int64

|  |
| --- |
| using [juce::int64](#a6afa306885ea6220ef17d2a02cfa7f0a) = long long |

A platform-independent 64-bit integer type.

## [◆](#a2a831a96019763c93ef9acd9b7d5e975)uint64

|  |
| --- |
| using [juce::uint64](#a2a831a96019763c93ef9acd9b7d5e975) = unsigned long long |

A platform-independent 64-bit unsigned integer type.

## [◆](#ad799a5fc49e67ae43205be807599f925)pointer\_sized\_int

|  |
| --- |
| using [juce::pointer\_sized\_int](#ad799a5fc49e67ae43205be807599f925) = int |

A signed integer type that's guaranteed to be large enough to hold a pointer without truncating it.

## [◆](#ae2af0c7a5d42a01058c5a333d3db0075)pointer\_sized\_uint

|  |
| --- |
| using [juce::pointer\_sized\_uint](#ae2af0c7a5d42a01058c5a333d3db0075) = unsigned int |

An unsigned integer type that's guaranteed to be large enough to hold a pointer without truncating it.

## [◆](#a34c66c9358902b47b394526ae0addeaf)DisableIfSameOrDerived

template<typename A, typename B>

|  |
| --- |
| using [juce::DisableIfSameOrDerived](#a34c66c9358902b47b394526ae0addeaf) = std::enable\_if\_t<! std::is\_base\_of\_v<A, std::remove\_reference\_t<B>>> |

Can be used to disable template constructors that would otherwise cause ambiguity with compiler-generated copy and move constructors.

Adapted from <https://ericniebler.com/2013/08/07/universal-references-and-the-copy-constructo/>

## [◆](#a7e33e94788af96bd19c405301b321541)juce\_wchar

|  |
| --- |
| using [juce::juce\_wchar](#a7e33e94788af96bd19c405301b321541) = wchar\_t |

A platform-independent 32-bit unicode character type.

## [◆](#a1a0cc759b072352d15b690cd11236503)ScopedLock

|  |
| --- |
| using [juce::ScopedLock](#a1a0cc759b072352d15b690cd11236503) = [CriticalSection::ScopedLockType](classjuce_1_1CriticalSection.html#a353a24e790f0fc4938d346f108724f15) |

Automatically locks and unlocks a [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.") object.

You can use a [ScopedLock](#a1a0cc759b072352d15b690cd11236503 "Automatically locks and unlocks a CriticalSection object.") as a local variable to provide RAII-based locking of a [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.").

e.g.

struct MyObject

{

[CriticalSection](classjuce_1_1CriticalSection.html) objectLock;

// assuming that this example function will be called by multiple threads

void foo()

{

const [ScopedLock](#a1a0cc759b072352d15b690cd11236503) myScopedLock (objectLock);

// objectLock is now locked...

...do some thread-safe work here...

// ...and objectLock gets unlocked here, as myScopedLock goes out of

// scope at the end of the block

}

};

[juce::CriticalSection](classjuce_1_1CriticalSection.html)

A re-entrant mutex.

**Definition** juce\_CriticalSection.h:55

[juce::ScopedLock](#a1a0cc759b072352d15b690cd11236503)

CriticalSection::ScopedLockType ScopedLock

Automatically locks and unlocks a CriticalSection object.

**Definition** juce\_CriticalSection.h:198

See also
:   [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex."), [ScopedUnlock](#aa38c37b0aae96000c39760c35ec08fa3 "Automatically unlocks and re-locks a CriticalSection object.")

## [◆](#aa38c37b0aae96000c39760c35ec08fa3)ScopedUnlock

|  |
| --- |
| using [juce::ScopedUnlock](#aa38c37b0aae96000c39760c35ec08fa3) = [CriticalSection::ScopedUnlockType](classjuce_1_1CriticalSection.html#a420a586bb132485b43d12e228946de0f) |

Automatically unlocks and re-locks a [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.") object.

This is the reverse of a [ScopedLock](#a1a0cc759b072352d15b690cd11236503 "Automatically locks and unlocks a CriticalSection object.") object - instead of locking the critical section for the lifetime of this object, it unlocks it.

Make sure you don't try to unlock critical sections that aren't actually locked!

e.g.

struct MyObject

{

[CriticalSection](classjuce_1_1CriticalSection.html) objectLock;

void foo()

{

{

const [ScopedLock](#a1a0cc759b072352d15b690cd11236503) myScopedLock (objectLock);

// objectLock is now locked...

{

[ScopedUnlock](#aa38c37b0aae96000c39760c35ec08fa3) myUnlocker (objectLock);

// ...and now unlocked...

}

// ...and now locked again...

}

// ...and finally unlocked.

}

};

[juce::ScopedUnlock](#aa38c37b0aae96000c39760c35ec08fa3)

CriticalSection::ScopedUnlockType ScopedUnlock

Automatically unlocks and re-locks a CriticalSection object.

**Definition** juce\_CriticalSection.h:238

See also
:   [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex."), [ScopedLock](#a1a0cc759b072352d15b690cd11236503 "Automatically locks and unlocks a CriticalSection object.")

## [◆](#a4d27318b27a7dd336efd9021daf28b7e)ScopedTryLock

|  |
| --- |
| using [juce::ScopedTryLock](#a4d27318b27a7dd336efd9021daf28b7e) = [CriticalSection::ScopedTryLockType](classjuce_1_1CriticalSection.html#ac4f7d9cd17c2a7df122578620e793431) |

Automatically tries to lock and unlock a [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.") object.

Use one of these as a local variable to control access to a [CriticalSection](classjuce_1_1CriticalSection.html "A re-entrant mutex.").

e.g.

struct MyObject

{

[CriticalSection](classjuce_1_1CriticalSection.html) objectLock;

void foo()

{

const [ScopedTryLock](#a4d27318b27a7dd336efd9021daf28b7e) myScopedTryLock (objectLock);

// Unlike using a ScopedLock, this may fail to actually get the lock, so you

// must call the isLocked() method before making any assumptions.

if (myScopedTryLock.isLocked())

{

...safely do some work...

}

else

{

// If we get here, then our attempt at locking failed because another thread had already locked it.

}

}

};

[juce::ScopedTryLock](#a4d27318b27a7dd336efd9021daf28b7e)

CriticalSection::ScopedTryLockType ScopedTryLock

Automatically tries to lock and unlock a CriticalSection object.

**Definition** juce\_CriticalSection.h:272

See also
:   [CriticalSection::tryEnter](classjuce_1_1CriticalSection.html#a26f7409dbdc85c86f849803b1953a977 "Attempts to lock this critical section without blocking."), [ScopedLock](#a1a0cc759b072352d15b690cd11236503 "Automatically locks and unlocks a CriticalSection object."), [ScopedUnlock](#aa38c37b0aae96000c39760c35ec08fa3 "Automatically unlocks and re-locks a CriticalSection object."), [ScopedReadLock](classjuce_1_1ScopedReadLock.html "Automatically locks and unlocks a ReadWriteLock object.")

## [◆](#a8affb2056c47fa4f3f6410ca8af17d68)MessageCallbackFunction

|  |
| --- |
| using [juce::MessageCallbackFunction](#a8affb2056c47fa4f3f6410ca8af17d68) = void\* (void\* userData) |

See [MessageManager::callFunctionOnMessageThread()](classjuce_1_1MessageManager.html#a61dc8c08f968959659efcfd4f2a615b1 "Calls a function using the message-thread.") for use of this function type.

## [◆](#a4d7e27662ad1aa7d15466d2ce0d5a6d7)CommandID

|  |
| --- |
| using [juce::CommandID](#a4d7e27662ad1aa7d15466d2ce0d5a6d7) = int |

A type used to hold the unique ID for an application command.

This is a numeric type, so it can be stored as an integer.

See also
:   [ApplicationCommandInfo](structjuce_1_1ApplicationCommandInfo.html "Holds information describing an application command."), [ApplicationCommandManager](classjuce_1_1ApplicationCommandManager.html "One of these objects holds a list of all the commands your app can perform, and despatches these comm..."), [ApplicationCommandTarget](classjuce_1_1ApplicationCommandTarget.html "A command target publishes a list of command IDs that it can perform."), [KeyPressMappingSet](classjuce_1_1KeyPressMappingSet.html "Manages and edits a list of keypresses, which it uses to invoke the appropriate command in an Applica...")

## [◆](#a9745f351865eafdc458f5e616679803a)OSCType

|  |
| --- |
| using [juce::OSCType](#a9745f351865eafdc458f5e616679803a) = char |

The type used for OSC type tags.

## [◆](#a9a9a6b4416868f14c0dc323228c42a6a)OSCTypeList

|  |
| --- |
| using [juce::OSCTypeList](#a9a9a6b4416868f14c0dc323228c42a6a) = [Array](classjuce_1_1Array.html)<[OSCType](#a9745f351865eafdc458f5e616679803a)> |

The type used for OSC type tag strings.

## Enumeration Type Documentation

## [◆](#a1163e395d3cf08d9d3e24e4b8bc5780a)SysexExtractorCallbackKind

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::SysexExtractorCallbackKind](#a1163e395d3cf08d9d3e24e4b8bc5780a) | | strong |

| Enumerator | |
| --- | --- |
| notSysex |  |
| ongoingSysex |  |
| lastSysex |  |

## [◆](#ad82a8d2a881029a62eca2349eb632186)WASAPIDeviceMode

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::WASAPIDeviceMode](#ad82a8d2a881029a62eca2349eb632186) | | strong |

Available modes for the WASAPI audio device.

Pass one of these to the [AudioIODeviceType::createAudioIODeviceType\_WASAPI()](classjuce_1_1AudioIODeviceType.html#aa284a0878743d2da044ac2713d402645 "Creates a WASAPI device type in the specified mode if it's available on this platform,...") method to create a WASAPI [AudioIODeviceType](classjuce_1_1AudioIODeviceType.html "Represents a type of audio driver, such as DirectSound, ASIO, CoreAudio, etc.") object in this mode.

| Enumerator | |
| --- | --- |
| shared |  |
| exclusive |  |
| sharedLowLatency |  |

## [◆](#ad973824dbcdf2b28762907b8b18d90cf)IncrementRef

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::IncrementRef](#ad973824dbcdf2b28762907b8b18d90cf) | | strong |

| Enumerator | |
| --- | --- |
| no |  |
| yes |  |

## [◆](#a83dee73cabc49b06c9dde515281c9a05)NotificationType

|  |
| --- |
| enum [juce::NotificationType](#a83dee73cabc49b06c9dde515281c9a05) |

These enums are used in various classes to indicate whether a notification event should be sent out.

| Enumerator | |
| --- | --- |
| dontSendNotification | No notification message should be sent. |
| sendNotification | Requests a notification message, either synchronous or not. |
| sendNotificationSync | Requests a synchronous notification. |
| sendNotificationAsync | Requests an asynchronous notification. |

## [◆](#abfba641855081860183568277aee04be)TypefaceMetricsKind

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::TypefaceMetricsKind](#abfba641855081860183568277aee04be) | | strong |

Identifiers for different styles of typeface metrics.

In new projects, it's recommended to use the 'portable' metrics kind, so that fonts display at a similar size on all platforms. Portable metrics are enabled by default when constructing a [Font](classjuce_1_1Font.html "Represents a particular font, including its size, style, etc.") using [FontOptions](classjuce_1_1FontOptions.html "Options that describe a particular font."). The old, deprecated [Font](classjuce_1_1Font.html "Represents a particular font, including its size, style, etc.") constructors will all request the legacy metrics kind instead. JUCE components that display text will query [LookAndFeel::getDefaultMetricsKind()](classjuce_1_1LookAndFeel.html#a0a56369a410ff0133da4a03c8ba16bf4 "Widgets can call this to find out the kind of metrics they should use when creating their own fonts.") to find the kind of metrics that should be used. This function can be overridden to switch the metrics kind for the entire [LookAndFeel](classjuce_1_1LookAndFeel.html "LookAndFeel objects define the appearance of all the JUCE widgets, and subclasses can be used to appl...").

The 'legacy' metrics kind uses the platform font facilities to retrieve font metrics. Each platform has its own idiosyncratic behaviour when computing metrics - depending on the typeface data, it's possible that the 'portable' metrics will differ from the 'legacy' metrics on every platform. The biggest differences between legacy and portable metrics are likely to be seen on Windows, so it may be helpful to check this platform first.

| Enumerator | |
| --- | --- |
| legacy | Old-style metrics that may differ for the same font file when running on different platforms.  This was the default behaviour prior to JUCE 8. |
| portable | Where possible, will return the same font metrics on all platforms.  It's a good idea to use this for new JUCE projects, to keep text layout and sizing consistent on all platforms. |

## [◆](#ab180870a09338a319b60d561268c5ae5)AccessibilityActionType

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::AccessibilityActionType](#ab180870a09338a319b60d561268c5ae5) | | strong |

An action that can be performed by an accessible UI element.

| Enumerator | |
| --- | --- |
| press | Represents a "press" action.  This will be called when the user "clicks" the UI element using an accessibility client. |
| toggle | Represents a "toggle" action.  This will be called when the user toggles the state of a UI element, for example a toggle button or the selection of a list item. |
| focus | Indicates that the UI element has received focus.  This will be called when a UI element receives focus from an accessibility client, or keyboard focus from the application. |
| showMenu | Represents the user showing a contextual menu for a UI element.  This will be called for UI elements which expand and collapse to show contextual information or menus, or show a popup. |

## [◆](#a70b306a3a4dafb4b6dfd08a82d8cda1b)AccessibilityEvent

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::AccessibilityEvent](#a70b306a3a4dafb4b6dfd08a82d8cda1b) | | strong |

A list of events that can be notified to any subscribed accessibility clients.

To post a notification, call [AccessibilityHandler::notifyAccessibilityEvent](classjuce_1_1AccessibilityHandler.html#a72feb43d7b245cb97a6242c1e8e73f52 "Used to send a notification to any observing accessibility clients that something has changed in the ...") on the associated handler with the appropriate [AccessibilityEvent](#a70b306a3a4dafb4b6dfd08a82d8cda1b "A list of events that can be notified to any subscribed accessibility clients.") type and listening clients will be notified.

| Enumerator | |
| --- | --- |
| valueChanged | Indicates that the UI element's value has changed.  This should be called on the handler that implements [AccessibilityValueInterface](classjuce_1_1AccessibilityValueInterface.html "An abstract interface representing the value of an accessibility element.") for the UI element that has changed. |
| titleChanged | Indicates that the title of the UI element has changed.  This should be called on the handler whose title has changed. |
| structureChanged | Indicates that the structure of the UI elements has changed in a significant way.  This should be called on the top-level handler whose structure has changed. |
| textSelectionChanged | Indicates that the selection of a text element has changed.  This should be called on the handler that implements [AccessibilityTextInterface](classjuce_1_1AccessibilityTextInterface.html "An abstract interface which represents a UI element that supports a text interface.") for the text element that has changed. |
| textChanged | Indicates that the visible text of a text element has changed.  This should be called on the handler that implements [AccessibilityTextInterface](classjuce_1_1AccessibilityTextInterface.html "An abstract interface which represents a UI element that supports a text interface.") for the text element that has changed. |
| rowSelectionChanged | Indicates that the selection of rows in a list or table has changed.  This should be called on the handler that implements [AccessibilityTableInterface](classjuce_1_1AccessibilityTableInterface.html "An abstract interface which represents a UI element that supports a table interface.") for the UI element that has changed. |

## [◆](#af1df29c6f2a82ee84dcfe4e7cd4ff60a)AccessibilityRole

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::AccessibilityRole](#af1df29c6f2a82ee84dcfe4e7cd4ff60a) | | strong |

The list of available roles for an [AccessibilityHandler](classjuce_1_1AccessibilityHandler.html "Base class for accessible Components.") object.

When creating a custom [AccessibilityHandler](classjuce_1_1AccessibilityHandler.html "Base class for accessible Components.") you should select the role that best describes the UI element being represented.

| Enumerator | |
| --- | --- |
| button |  |
| toggleButton |  |
| radioButton |  |
| comboBox |  |
| image |  |
| slider |  |
| label |  |
| staticText |  |
| editableText |  |
| menuItem |  |
| menuBar |  |
| popupMenu |  |
| table |  |
| tableHeader |  |
| column |  |
| row |  |
| cell |  |
| hyperlink |  |
| list |  |
| listItem |  |
| tree |  |
| treeItem |  |
| progressBar |  |
| group |  |
| dialogWindow |  |
| window |  |
| scrollBar |  |
| tooltip |  |
| splashScreen |  |
| ignored |  |
| unspecified |  |

## [◆](#a564581792127c08482527ce9ef861a7a)MessageBoxIconType

|  |  |  |
| --- | --- | --- |
| |  | | --- | | enum class [juce::MessageBoxIconType](#a564581792127c08482527ce9ef861a7a) | | strong |

The type of icon to show in the dialog box.

| Enumerator | |
| --- | --- |
| NoIcon | No icon will be shown on the dialog box. |
| QuestionIcon | A question-mark icon, for dialog boxes that need the user to answer a question. |
| WarningIcon | An exclamation mark to indicate that the dialog is a warning about something and shouldn't be ignored. |
| InfoIcon | An icon that indicates that the dialog box is just giving the user some information, which doesn't require a response from them. |

## Function Documentation

## [◆](#a6297e7da153f261d1ddfc6ea7461116f)makeAnimationLimits() [1/2]

template<typename ValueType>

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)< ValueType > juce::makeAnimationLimits | ( | const ValueType & | *end* | ) |  |

Creates an instance of [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html "Helper class for using linear interpolation between a begin and an end value."), deducing ValueType from the function argument.

References [end()](#a5050fe52825e9808a414c41cb63f203d).

## [◆](#adce340d870896074373c7b0579974f4e)makeAnimationLimits() [2/2]

template<typename ValueType>

|  |  |  |  |
| --- | --- | --- | --- |
| [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html)< ValueType > juce::makeAnimationLimits | ( | const ValueType & | *begin*, |
|  |  | const ValueType & | *end* ) |

Creates an instance of [StaticAnimationLimits](classjuce_1_1StaticAnimationLimits.html "Helper class for using linear interpolation between a begin and an end value."), deducing ValueType from the function arguments.

References [begin()](#af34431f7bddb013e26aa5d927bb3f3dc), and [end()](#a5050fe52825e9808a414c41cb63f203d).

## [◆](#ad8f2ae9ddea363b79a3ff5d94d5ba1d9)operator==() [1/16]

template<typename Type>

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::operator== | ( | const [AudioBuffer](classjuce_1_1AudioBuffer.html)< Type > & | *a*, |
|  |  | const [AudioBuffer](classjuce_1_1AudioBuffer.html)< Type > & | *b* ) |

References [begin()](#af34431f7bddb013e26aa5d927bb3f3dc), [end()](#a5050fe52825e9808a414c41cb63f203d), [juce::AudioBuffer< Type >::getNumChannels()](classjuce_1_1AudioBuffer.html#a552d5869a1380d2be8bd144dd1328a28), and [x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e).

Referenced by [juce::MidiBufferIterator::operator!=()](classjuce_1_1MidiBufferIterator.html#a770906420f8e7ea89fd16fab22463ad3), and [juce::SortedSet< ElementType, TypeOfCriticalSectionToUse >::operator!=()](classjuce_1_1SortedSet.html#abc1d6a4e9bde78b644b039c3bea9b7eb).

## [◆](#ad14d1aa297079a0d1dd0935f267f7a02)operator!=() [1/16]

template<typename Type>

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::operator!= | ( | const [AudioBuffer](classjuce_1_1AudioBuffer.html)< Type > & | *a*, |
|  |  | const [AudioBuffer](classjuce_1_1AudioBuffer.html)< Type > & | *b* ) |

## [◆](#ac826931c53a74ce18b7245f8f0968eb4)createPluginFilterOfType()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | std::unique\_ptr< [AudioProcessor](classjuce_1_1AudioProcessor.html) > juce::createPluginFilterOfType | ( | [AudioProcessor::WrapperType](classjuce_1_1AudioProcessor.html#a150f6effa552ade329df6dd7dd29b158) | *type* | ) |  | | inline |

References [createPluginFilter()](juce__audio__processors_8h.html#a62f69a86baff96d3ee5c287e100adc66), [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a), [rawToUniquePtr()](#af6c1b0ef25109c6c86fbfb98e7b6d4b7), [juce::AudioProcessor::setTypeOfNextNewPlugin()](classjuce_1_1AudioProcessor.html#aa52a9fa7b5827a22d3c1b925e852a547), and [juce::AudioProcessor::wrapperType\_Undefined](classjuce_1_1AudioProcessor.html#a150f6effa552ade329df6dd7dd29b158a75a60d5756fb898cd03a277711158701).

## [◆](#a3896f65fc15ca3142754e27fc44161f2)addDefaultFormatsToManager()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::addDefaultFormatsToManager | ( | [AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html) & |  | ) |  |

Add all standard plugin formats to the [AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html "This maintains a list of known AudioPluginFormats."), *with* UI support.

This function replaces [AudioPluginFormatManager::addDefaultFormats()](classjuce_1_1AudioPluginFormatManager.html#aa75db33faad6843757daf3d8e8789485 "This function has been removed.").

## [◆](#acc4f0ab63e5615e24558498e7eff6524)addHeadlessDefaultFormatsToManager()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::addHeadlessDefaultFormatsToManager | ( | [AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html) & |  | ) |  |

Add all standard plugin formats to the [AudioPluginFormatManager](classjuce_1_1AudioPluginFormatManager.html "This maintains a list of known AudioPluginFormats."), *without* UI support.

If you use one of these formats to load a plugin, the resulting plugin will always return false from hasEditor(), and return nullptr from createEditor().

This function is intended for use in commandline projects that never need to load plugin UIs. In such cases, build times can be improved by omitting UI code from the project.

This is a cut-down version of the old [AudioPluginFormatManager::addDefaultFormats()](classjuce_1_1AudioPluginFormatManager.html#aa75db33faad6843757daf3d8e8789485 "This function has been removed.").

## [◆](#a7cd90270e3feb9f6dca64ec77485aec3)makeARASizedStruct()

template<typename Obj, typename Member, typename... Ts>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Obj juce::makeARASizedStruct | ( | Member Obj::\* | *member*, | |  |  | Ts &&... | *ts* ) | | constexpr |

References [makeARASizedStruct()](#a7cd90270e3feb9f6dca64ec77485aec3).

Referenced by [juce::ARAHostModel::AudioModification::getEmptyProperties()](classjuce_1_1ARAHostModel_1_1AudioModification.html#a8fc1ae9023d0e8ee6a5e9d291db8fde9), [juce::ARAHostModel::AudioSource::getEmptyProperties()](classjuce_1_1ARAHostModel_1_1AudioSource.html#a1bf6a09910db7d6ea9668a9dd94ed4a8), [juce::ARAHostModel::MusicalContext::getEmptyProperties()](classjuce_1_1ARAHostModel_1_1MusicalContext.html#a30487a1f61dcb93d8615f138cbdb5569), [juce::ARAHostModel::PlaybackRegion::getEmptyProperties()](structjuce_1_1ARAHostModel_1_1PlaybackRegion.html#ae7b00320a2e2f478b54f1081e2905fcc), [juce::ARAHostModel::RegionSequence::getEmptyProperties()](classjuce_1_1ARAHostModel_1_1RegionSequence.html#aab36d9d99c252c2d2ae4f5d2bfe7e83c), and [makeARASizedStruct()](#a7cd90270e3feb9f6dca64ec77485aec3).

## [◆](#aae6a007f4da9471543e3d9b6f3fd66e6)createARAFactoryAsync()

|  |  |  |  |
| --- | --- | --- | --- |
| void [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) juce::createARAFactoryAsync | ( | [AudioPluginInstance](classjuce_1_1AudioPluginInstance.html) & | *instance*, |
|  |  | std::function< void([ARAFactoryWrapper](classjuce_1_1ARAFactoryWrapper.html))> | *cb* ) |

Calls the provided callback with an [ARAFactoryWrapper](classjuce_1_1ARAFactoryWrapper.html "Encapsulates an ARAFactory pointer and makes sure that it remains in a valid state for the lifetime o...") object obtained from the provided [AudioPluginInstance](classjuce_1_1AudioPluginInstance.html "Base class for an active instance of a plugin.").

If the provided [AudioPluginInstance](classjuce_1_1AudioPluginInstance.html "Base class for an active instance of a plugin.") has no [ARA](namespaceARA.html) extensions, the callback will be called with an [ARAFactoryWrapper](classjuce_1_1ARAFactoryWrapper.html "Encapsulates an ARAFactory pointer and makes sure that it remains in a valid state for the lifetime o...") that wraps a nullptr.

The object passed to the callback must be checked even if the plugin instance reports having [ARA](namespaceARA.html) extensions.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a0e344175d4b23e66fb78f3e5cb1a465f)arrayContainsPlugin()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::arrayContainsPlugin | ( | const [OwnedArray](classjuce_1_1OwnedArray.html)< [PluginDescription](classjuce_1_1PluginDescription.html) > & | *list*, | |  |  | const [PluginDescription](classjuce_1_1PluginDescription.html) & | *desc* ) | | inlinestatic |

References [list](#af1df29c6f2a82ee84dcfe4e7cd4ff60aa10ae9fc7d453b0dd525d0edf2ede7961).

## [◆](#a70141894e550605f902d768059d6b7df)sortArray()

template<class ElementType, class ElementComparator>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::sortArray | ( | ElementComparator & | *comparator*, | |  |  | ElementType \*const | *array*, | |  |  | int | *firstElement*, | |  |  | int | *lastElement*, | |  |  | const bool | *retainOrderOfEquivalentItems* ) | | static |

Sorts a range of elements in an array.

The comparator object that is passed-in must define a public method with the following signature:

int compareElements (ElementType first, ElementType second);

...and this method must return:

- a value of < 0 if the first comes before the second
- a value of 0 if the two objects are equivalent
- a value of > 0 if the second comes before the first

To improve performance, the compareElements() method can be declared as static or const.

Parameters
:   |  |  |
    | --- | --- |
    | comparator | an object which defines a compareElements() method |
    | array | the array to sort |
    | firstElement | the index of the first element of the range to be sorted |
    | lastElement | the index of the last element in the range that needs sorting (this is inclusive) |
    | retainOrderOfEquivalentItems | if true, the order of items that the comparator deems the same will be maintained - this will be a slower algorithm than if they are allowed to be moved around. |

See also
:   sortArrayRetainingOrder

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

Referenced by [juce::Array< ElementType, TypeOfCriticalSectionToUse, minimumAllocatedSize >::sort()](classjuce_1_1Array.html#a937f16f4ef0c7ec386c2cb2cbc6a6eaa), [juce::OwnedArray< ObjectClass, TypeOfCriticalSectionToUse >::sort()](classjuce_1_1OwnedArray.html#ad4fc245a161dbc0dd30d17696d9ad0d8), [juce::ReferenceCountedArray< ObjectClass, TypeOfCriticalSectionToUse >::sort()](classjuce_1_1ReferenceCountedArray.html#a54f404f41dc8423b9290b717f81dedbc), and [juce::XmlElement::sortChildElements()](classjuce_1_1XmlElement.html#a4b3018ab8785e7111e6161880dbdea5d).

## [◆](#a2757ab4ecb4f53429578872341d4a997)findInsertIndexInSortedArray()

template<class ElementType, class ElementComparator>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | int juce::findInsertIndexInSortedArray | ( | ElementComparator & | *comparator*, | |  |  | ElementType \*const | *array*, | |  |  | const ElementType | *newElement*, | |  |  | int | *firstElement*, | |  |  | int | *lastElement* ) | | static |

Searches a sorted array of elements, looking for the index at which a specified value should be inserted for it to be in the correct order.

The comparator object that is passed-in must define a public method with the following signature:

int compareElements (ElementType first, ElementType second);

...and this method must return:

- a value of < 0 if the first comes before the second
- a value of 0 if the two objects are equivalent
- a value of > 0 if the second comes before the first

To improve performance, the compareElements() method can be declared as static or const.

Parameters
:   |  |  |
    | --- | --- |
    | comparator | an object which defines a compareElements() method |
    | array | the array to search |
    | newElement | the value that is going to be inserted |
    | firstElement | the index of the first element to search |
    | lastElement | the index of the last element in the range (this is non-inclusive) |

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

Referenced by [juce::ReferenceCountedArray< ObjectClass, TypeOfCriticalSectionToUse >::addOrReplaceSorted()](classjuce_1_1ReferenceCountedArray.html#abb362397082e2016eb6ffb16de39badd), [juce::Array< SelectableItemType >::addSorted()](classjuce_1_1Array.html#a888352fb2536c4ba21df96d82e1b46dd), [juce::OwnedArray< ObjectClass, TypeOfCriticalSectionToUse >::addSorted()](classjuce_1_1OwnedArray.html#acec8ca35ce3c0724be47d4bdfa695868), [juce::ReferenceCountedArray< ObjectClass, TypeOfCriticalSectionToUse >::addSorted()](classjuce_1_1ReferenceCountedArray.html#adbc0c0c151bf80920318a8a5cc9e9b38), and [juce::TreeViewItem::addSubItemSorted()](classjuce_1_1TreeViewItem.html#a3194f257292b618823a3d82c6a0c1490).

## [◆](#a9607e3c1c1d039fbc3ac1e17d9203776)makeRange()

template<typename Begin, typename End = Begin>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | auto juce::makeRange | ( | Begin | *begin*, | |  |  | End | *end* ) | | nodiscardconstexpr |

Given two iterators "begin" and "end", returns an [IteratorPair](classjuce_1_1IteratorPair.html "Wraps a pair of iterators, providing member begin() and end() functions that return those iterators.") with a member [begin()](#af34431f7bddb013e26aa5d927bb3f3dc "Returns the iterator that was passed in.") and [end()](#a5050fe52825e9808a414c41cb63f203d "Returns a default-constructed sentinel value.") function.

This pair can be used in contexts that expect an iterable range, the most significant of which is ranged-for loops. This automatically deduces the Begin and End types, so it is more concise to use than directly calling the [IteratorPair](classjuce_1_1IteratorPair.html "Wraps a pair of iterators, providing member begin() and end() functions that return those iterators.") constructor.

References [begin()](#af34431f7bddb013e26aa5d927bb3f3dc), and [end()](#a5050fe52825e9808a414c41cb63f203d).

## [◆](#a21e72d722b651b7b2da014254bc51988)enumerate()

template<typename [Range](classjuce_1_1Range.html), typename Index = detail::withAdlSize::AdlSignedSize<Range>>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | auto juce::enumerate | ( | [Range](classjuce_1_1Range.html) && | *range*, | |  |  | Index | *startingValue* = {} ) | | nodiscardconstexpr |

Given a range and an optional starting offset, returns an [IteratorPair](classjuce_1_1IteratorPair.html "Wraps a pair of iterators, providing member begin() and end() functions that return those iterators.") that holds EnumerateIterators wrapping the [begin()](#af34431f7bddb013e26aa5d927bb3f3dc "Returns the iterator that was passed in.") and [end()](#a5050fe52825e9808a414c41cb63f203d "Returns a default-constructed sentinel value.") of the range.

This is useful in situations where you need to iterate some range, but also query the position of each item in the range.

A simple usage might look like this:

std::list<int> elements { 10, 20, 30, 40, 50 };

for (const auto pair : [enumerate](#a21e72d722b651b7b2da014254bc51988) (elements))

std::cout << pair.index << ' ' << pair.value << ' ';

// output: 0 10 1 20 2 30 3 40 4 50

[juce::enumerate](#a21e72d722b651b7b2da014254bc51988)

constexpr auto enumerate(Range &&range, Index startingValue={})

Given a range and an optional starting offset, returns an IteratorPair that holds EnumerateIterators ...

**Definition** juce\_Enumerate.h:431

You can also use structured bindings to concisely destructure each [Enumerated](structjuce_1_1Enumerated.html "Returned when dereferencing an EnumerateIterator.") instance:

for (const auto [index, value] : [enumerate](#a21e72d722b651b7b2da014254bc51988) (elements))

std::cout << index << ' ' << value << ' ';

Note that the [Enumerated](structjuce_1_1Enumerated.html "Returned when dereferencing an EnumerateIterator.") instance is returned by value. This is because each [Enumerated](structjuce_1_1Enumerated.html "Returned when dereferencing an EnumerateIterator.") instance is created on-demand when the iterator is dereferenced. As a result, the following will result in a dangling reference, and will probably trigger a compiler warning:

// BAD IDEA: creating a reference to a temporary Enumerated instance

for (auto& [index, value] : [enumerate](#a21e72d722b651b7b2da014254bc51988) (elements))

...

The 'value' member of [Enumerated](structjuce_1_1Enumerated.html "Returned when dereferencing an EnumerateIterator.") automatically assumes the same type as dereferencing the wrapped iterator, which is normally a reference to an element of a container. In the following snippet, the type of '[index, value]' is 'const [Enumerated<ptrdiff\_t, int&>](structjuce_1_1Enumerated.html "Returned when dereferencing an EnumerateIterator.")', the type of 'index' is 'ptrdiff\_t', and the type of 'value' is 'int&'.

std::vector<int> elements { 10, 20, 30, 40, 50 };

for (const auto [index, value] : [enumerate](#a21e72d722b651b7b2da014254bc51988) (elements))

...

By default, the constness of pair.value will match the constness of the range passed to enumerate. If you pass a mutable lvalue reference to enumerate, then each value will also be mutable. If you pass a constant lvalue reference to enumerate, then each value will be const. If you know that you don't need the iterated elements to be mutable, it's good practice to wrap the range with std::as\_const before passing it to enumerate:

for (const auto [index, value] : [enumerate](#a21e72d722b651b7b2da014254bc51988) (std::as\_const (elements)))

{

// value is immutable here

}

Referenced by [juce::BytestreamSysexExtractor::push()](classjuce_1_1BytestreamSysexExtractor.html#acff16a1ffab85b92a949cbb6503e8afe).

## [◆](#ad9ae95015a2e99290c79a3245fc6c48e)operator!=() [2/16]

template<size\_t len, typename T>

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::operator!= | ( | const FixedSizeFunction< len, T > & | *fn*, |
|  |  | std::nullptr\_t | ) |

## [◆](#acc85b98b0fb05b15b9b66e2bcecab56e)operator!=() [3/16]

template<size\_t len, typename T>

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::operator!= | ( | std::nullptr\_t | , |
|  |  | const FixedSizeFunction< len, T > & | *fn* ) |

## [◆](#a655ad2c7e78f3d554455a5f5a91e29a6)operator==() [2/16]

template<size\_t len, typename T>

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::operator== | ( | const FixedSizeFunction< len, T > & | *fn*, |
|  |  | std::nullptr\_t | ) |

## [◆](#a36dac46f4558be497278aaa5dc40a8f6)operator==() [3/16]

template<size\_t len, typename T>

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::operator== | ( | std::nullptr\_t | , |
|  |  | const FixedSizeFunction< len, T > & | *fn* ) |

## [◆](#a1db8004774c0a9a9dfcf45d9270eaf1a)makeOptional()

template<typename [Value](classjuce_1_1Value.html)>

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [Optional](classjuce_1_1Optional.html)< std::decay\_t< [Value](classjuce_1_1Value.html) > > juce::makeOptional | ( | [Value](classjuce_1_1Value.html) && | *v* | ) |  |

## [◆](#aa721a18622d1e3934b30acb0b132b2dc)Span() [1/5]

template<typename T, typename End>

|  |  |  |  |
| --- | --- | --- | --- |
| juce::Span | ( | T | , |
|  |  | End | ) -> Span< std::remove\_pointer\_t< decltype(detail::toAddress(std::declval< T >()))> > |

## [◆](#a586d86bc65dc714026936f794ddc5df3)Span() [2/5]

template<typename T, size\_t N>

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::Span | ( | T(&) | [N] | ) | -> Span< T, N > |

## [◆](#a6a022f60bd0897c3ab1ae9b8a998e43b)Span() [3/5]

template<typename T, size\_t N>

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::Span | ( | std::array< T, N > & |  | ) | -> Span< T, N > |

## [◆](#a7777941d32533eca3e649ea5ea574cb4)Span() [4/5]

template<typename T, size\_t N>

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::Span | ( | const std::array< T, N > & |  | ) | -> Span< const T, N > |

## [◆](#af74afe73840df16b1b8b9c06fa6028b4)Span() [5/5]

template<typename [Range](classjuce_1_1Range.html)>

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::Span | ( | [Range](classjuce_1_1Range.html) && | *r* | ) | -> Span< std::remove\_pointer\_t< decltype(std::data(r))> > |

## [◆](#af2de58d960317a01043b5d9fff58dc1a)operator==() [4/16]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator== | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const [var](classjuce_1_1var.html) & | ) |

Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a2965a0934565d6e7352ca27b613d8e23)operator!=() [4/16]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator!= | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const [var](classjuce_1_1var.html) & | ) |

Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a6a4b06fc6c5d80dd209174bba7eda89d)operator<() [1/4]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator< | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const [var](classjuce_1_1var.html) & | ) |

Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a249f2b2f9fb8bbafd5bc5128ccda1970)operator<=() [1/4]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator<= | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const [var](classjuce_1_1var.html) & | ) |

Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a1762f00d17e4eddf773a47edabc38c89)operator>() [1/4]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator> | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const [var](classjuce_1_1var.html) & | ) |

Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a7fc1f7d229990cdf2152607e47adffac)operator>=() [1/4]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator>= | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const [var](classjuce_1_1var.html) & | ) |

Compares the values of two var objects, using the [var::equals()](classjuce_1_1var.html#aa0baad0471288b84ca67bd4f8dd2c56f "Returns true if this var has the same value as the one supplied.") comparison.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#ac18c643e6804b95e45a32040d1f9f40f)operator==() [5/16]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator== | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const [String](classjuce_1_1String.html) & | ) |

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a2cd50badc9e17eaa9a2f356d4800d96b)operator!=() [5/16]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator!= | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const [String](classjuce_1_1String.html) & | ) |

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#ad5c7cb48b5df5049d71ce230f7e84c3b)operator==() [6/16]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator== | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const char \* | ) |

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a194102d1163982a11b246a5ca1db86c7)operator!=() [6/16]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator!= | ( | const [var](classjuce_1_1var.html) & | , |
|  |  | const char \* | ) |

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a48ff8ea4e5b6a0c14a3b7ff923b0c73e)operator\*() [1/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | const [DirectoryEntry](classjuce_1_1DirectoryEntry.html) & juce::operator\* | ( | const [DirectoryEntry](classjuce_1_1DirectoryEntry.html) & | *e* | ) |  | | inlinenoexcept |

A convenience operator so that the expression \*it++ works correctly when it is an instance of [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html "Allows iterating over files and folders using C++11 range-for syntax.").

## [◆](#af34431f7bddb013e26aa5d927bb3f3dc)begin()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) juce::begin | ( | const [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) & | *it* | ) |  | | inline |

Returns the iterator that was passed in.

Provided for range-for compatibility.

Referenced by [juce::AudioProcessorValueTreeState::ParameterLayout::add()](classjuce_1_1AudioProcessorValueTreeState_1_1ParameterLayout.html#a31cb7a302049b55eadff5402965bdc12), [makeAnimationLimits()](#adce340d870896074373c7b0579974f4e), [makeRange()](#a9607e3c1c1d039fbc3ac1e17d9203776), [operator==()](#ad8f2ae9ddea363b79a3ff5d94d5ba1d9), [juce::AudioProcessorValueTreeState::ParameterLayout::ParameterLayout()](classjuce_1_1AudioProcessorValueTreeState_1_1ParameterLayout.html#ac6045ab41321796bee3ad760acee5fbe), [juce::CharacterFunctions::trimBegin()](classjuce_1_1CharacterFunctions.html#a21ab4827af88cdbae4909abfbbab0539), and [juce::CharacterFunctions::trimEnd()](classjuce_1_1CharacterFunctions.html#a1eebd09e11d98a965c33f24a7a6cc690).

## [◆](#a5050fe52825e9808a414c41cb63f203d)end()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) juce::end | ( | const [RangedDirectoryIterator](classjuce_1_1RangedDirectoryIterator.html) & |  | ) |  | | inline |

Returns a default-constructed sentinel value.

Provided for range-for compatibility.

Referenced by [juce::AudioProcessorValueTreeState::ParameterLayout::add()](classjuce_1_1AudioProcessorValueTreeState_1_1ParameterLayout.html#a31cb7a302049b55eadff5402965bdc12), [juce::CodeDocument::findLineContaining()](classjuce_1_1CodeDocument.html#a836fc3e3255cb9b4eb3a18aa72f4172d), [juce::CodeDocument::findTokenContaining()](classjuce_1_1CodeDocument.html#aead4c55390e81c9b5e6681e2f44456ca), [juce::StringPool::getPooledString()](classjuce_1_1StringPool.html#a81caecc03a3eea807941a441f3612e30), [juce::CodeDocument::getTextBetween()](classjuce_1_1CodeDocument.html#af6c2d855bba84c28b05bf3a9a4958c04), [juce::CharacterFunctions::lengthUpTo()](classjuce_1_1CharacterFunctions.html#a80b2ec6c7012f38fda143f756833e734), [juce::CharPointer\_ASCII::lengthUpTo()](classjuce_1_1CharPointer__ASCII.html#a305eb0a23e288f705619d15d290cfff6), [juce::CharPointer\_UTF16::lengthUpTo()](classjuce_1_1CharPointer__UTF16.html#a82f84843f6c82e952b805f564c964298), [juce::CharPointer\_UTF32::lengthUpTo()](classjuce_1_1CharPointer__UTF32.html#a66f0dd0e75445b3e41aba33c18e580ca), [juce::CharPointer\_UTF8::lengthUpTo()](classjuce_1_1CharPointer__UTF8.html#a40b32c75645ed44986e784ee51e8e32a), [juce::Path::lineTo()](classjuce_1_1Path.html#a9cc00efe0f73f24683f68a2393e33112), [makeAnimationLimits()](#adce340d870896074373c7b0579974f4e), [makeAnimationLimits()](#a6297e7da153f261d1ddfc6ea7461116f), [makeRange()](#a9607e3c1c1d039fbc3ac1e17d9203776), [operator==()](#ad8f2ae9ddea363b79a3ff5d94d5ba1d9), [juce::SparseSet< Type >::operator[]()](classjuce_1_1SparseSet.html#a771241abe641e7870530385b72a992b2), [juce::AudioProcessorValueTreeState::ParameterLayout::ParameterLayout()](classjuce_1_1AudioProcessorValueTreeState_1_1ParameterLayout.html#ac6045ab41321796bee3ad760acee5fbe), [juce::ListenerList< ListenerClass, ArrayType >::remove()](classjuce_1_1ListenerList.html#a9a7bf470cd0e53e17fb4e3484cb6afc9), [juce::CodeEditorComponent::selectRegion()](classjuce_1_1CodeEditorComponent.html#a07939a817c49944b92edf70543051760), [juce::CharacterFunctions::trimBegin()](classjuce_1_1CharacterFunctions.html#a21ab4827af88cdbae4909abfbbab0539), and [juce::CharacterFunctions::trimEnd()](classjuce_1_1CharacterFunctions.html#a1eebd09e11d98a965c33f24a7a6cc690).

## [◆](#ae392e83888e1d882acc2240a74b5ee67)juce\_isRunningUnderDebugger()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::juce\_isRunningUnderDebugger | ( |  | ) |  | | externnoexcept |

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a909d67434160ef8d07732e6c84c9e527)logAssertion()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::logAssertion | ( | const char \* | *file*, | |  |  | int | *line* ) | | externnoexcept |

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58), and [logAssertion()](#a909d67434160ef8d07732e6c84c9e527).

Referenced by [logAssertion()](#a909d67434160ef8d07732e6c84c9e527).

## [◆](#a902286e4f50adeda206be1ad00473117)operator<<() [1/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | const [BigInteger](classjuce_1_1BigInteger.html) & | *value* ) |

Writes a [BigInteger](classjuce_1_1BigInteger.html "An arbitrarily large integer class.") to an [OutputStream](classjuce_1_1OutputStream.html "The base class for streams that write data to some kind of destination.") as a UTF8 decimal string.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a86deae84ff8b95d7e40214a493b3dfe0)ignoreUnused()

template<typename... Types>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::ignoreUnused | ( | Types && | *...* | ) |  | | noexcept |

Handy function for avoiding unused variables warning.

Referenced by [juce\_isfinite()](#aa261e4b0277682de0a575c1ec59b88c9).

## [◆](#af55f43e59a0579af844c014471730b02)numElementsInArray()

template<typename Type, size\_t N>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::numElementsInArray | ( | Type(&) | [N] | ) |  | | constexprnoexcept |

Handy function for getting the number of elements in a simple const C array.

E.g.

static int myArray[] = { 1, 2, 3 };

int numElements = [numElementsInArray](#af55f43e59a0579af844c014471730b02) (myArray) // returns 3

[juce::numElementsInArray](#af55f43e59a0579af844c014471730b02)

constexpr int numElementsInArray(Type(&)[N]) noexcept

Handy function for getting the number of elements in a simple const C array.

**Definition** juce\_MathsFunctions.h:115

Referenced by [juce::AudioBuffer< float >::AudioBuffer()](classjuce_1_1AudioBuffer.html#ab8e2c916e7044c48ad8a7f2aa1baeaae), and [juce::AudioBuffer< float >::operator=()](classjuce_1_1AudioBuffer.html#a92679055739d65bfb21e58fec64fbd9e).

## [◆](#a9c035fae28919df676315ff52cbe93c5)juce\_hypot()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::juce\_hypot | ( | Type | *a*, | |  |  | Type | *b* ) | | noexcept |

Using juce\_hypot is easier than dealing with the different types of hypot function that are provided by the various platforms and compilers.

Referenced by [juce::Point< ValueType >::getDistanceFrom()](classjuce_1_1Point.html#a06c6939707f3b44e3cfab643cdf62c33), [juce::Point< ValueType >::getDistanceFromOrigin()](classjuce_1_1Point.html#af67fc9590c4a7e3a64c3570adfbefed5), and [juce::Line< ValueType >::getPointAlongLine()](classjuce_1_1Line.html#ad18b0a70e682a4b2d5e93f562b736e54).

## [◆](#ad957e52c40058846ec6e4fff1c5d8e10)degreesToRadians()

template<typename FloatType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | FloatType juce::degreesToRadians | ( | FloatType | *degrees* | ) |  | | constexprnoexcept |

Converts an angle in degrees to radians.

References [juce::MathConstants< FloatType >::pi](structjuce_1_1MathConstants.html#ae5fd7ce0fec6afbb12190497573e159b).

## [◆](#a9f96154c5cf06564d0d38154c0ec4613)radiansToDegrees()

template<typename FloatType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | FloatType juce::radiansToDegrees | ( | FloatType | *radians* | ) |  | | constexprnoexcept |

Converts an angle in radians to degrees.

References [juce::MathConstants< FloatType >::pi](structjuce_1_1MathConstants.html#ae5fd7ce0fec6afbb12190497573e159b).

## [◆](#aa261e4b0277682de0a575c1ec59b88c9)juce\_isfinite()

template<typename NumericType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::juce\_isfinite | ( | NumericType | *value* | ) |  | | noexcept |

The isfinite() method seems to vary between platforms, so this is a platform-independent function for it.

References [ignoreUnused()](#a86deae84ff8b95d7e40214a493b3dfe0).

Referenced by [juce::StatisticsAccumulator< FloatType >::addValue()](classjuce_1_1StatisticsAccumulator.html#ad1fde3b0d9e8baf854fda6dc35fb4712), [juce::Point< ValueType >::isFinite()](classjuce_1_1Point.html#aa1724989f186111842b952a1ceffddd6), and [juce::Rectangle< ValueType >::isFinite()](classjuce_1_1Rectangle.html#a9d444627d1e3e5b8dce0620535608d9b).

## [◆](#a4b6bf8164808416cb5c5639b17cb019f)exactlyEqual()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::exactlyEqual | ( | Type | *a*, | |  |  | Type | *b* ) | | constexpr |

Equivalent to operator==, but suppresses float-equality warnings.

This allows code to be explicit about float-equality checks that are known to have the correct semantics.

References [JUCE\_BEGIN\_IGNORE\_WARNINGS\_GCC\_LIKE](juce__CompilerWarnings_8h.html#a0112339834a6548e4123e394b9ed95e2), and [JUCE\_END\_IGNORE\_WARNINGS\_GCC\_LIKE](juce__CompilerWarnings_8h.html#a157f2229764b17137d8814bec95df109).

Referenced by [juce::Array< SelectableItemType >::contains()](classjuce_1_1Array.html#a8b63ab45523667d4c4caf637312be0b1), [juce::NormalisableRange< ValueType >::convertFrom0to1()](classjuce_1_1NormalisableRange.html#a7935f155d62f394bd67182846f3f0dcc), [juce::NormalisableRange< ValueType >::convertTo0to1()](classjuce_1_1NormalisableRange.html#ad1c1aca65889e62a8348dc6069957fc4), [juce::Rectangle< ValueType >::enlargeIfAdjacent()](classjuce_1_1Rectangle.html#a9a948029ec22aaacf603a28b9b667a81), [juce::UnitTest::expectEquals()](classjuce_1_1UnitTest.html#a616666087f952e2ffa5a71b5bee5771e), [juce::UnitTest::expectNotEquals()](classjuce_1_1UnitTest.html#ae82836f0bc74568f9c86e11706bde871), [juce::Array< SelectableItemType >::indexOf()](classjuce_1_1Array.html#a6f8227c008ac09f87ad55427361a9369), [juce::Range< ValueType >::isEmpty()](classjuce_1_1Range.html#a29e755a9947bb1491a48bfe1b76be730), [juce::ArrayBase< ElementType, TypeOfCriticalSectionToUse >::operator==()](classjuce_1_1ArrayBase.html#ae9f875d840d79e6c76348755f96eef0c), [juce::CachedValue< Type >::setValue()](classjuce_1_1CachedValue.html#a727ca09333cc81c5e7fc85301cfd72ae), and [juce::String::toDecimalStringWithSignificantFigures()](classjuce_1_1String.html#a279f5058fe176608d98c4065ce58d53c).

## [◆](#acb76ddc305daeaea205056a3b306b3b3)absoluteTolerance()

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [Tolerance](classjuce_1_1Tolerance.html)< Type > juce::absoluteTolerance | ( | Type | *tolerance* | ) |  | | static |

Returns a type deduced [Tolerance](classjuce_1_1Tolerance.html "A class encapsulating both relative and absolute tolerances for use in floating-point comparisons.") object containing only an absolute tolerance.

See also
:   [Tolerance::withAbsolute](classjuce_1_1Tolerance.html#af3544be548e5f8784e71e4e5ffa397a2 "Returns a copy of this Tolerance object with a new absolute tolerance."), [approximatelyEqual](#a304d4714b8f29c2bc0b3981940932a8a "Returns true if the two floating-point numbers are approximately equal.")

References [juce::Tolerance< Type >::withAbsolute()](classjuce_1_1Tolerance.html#af3544be548e5f8784e71e4e5ffa397a2).

## [◆](#a8f7a8f8eb30027d39baaed9ed6c54399)relativeTolerance()

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [Tolerance](classjuce_1_1Tolerance.html)< Type > juce::relativeTolerance | ( | Type | *tolerance* | ) |  | | static |

Returns a type deduced [Tolerance](classjuce_1_1Tolerance.html "A class encapsulating both relative and absolute tolerances for use in floating-point comparisons.") object containing only a relative tolerance.

See also
:   [Tolerance::withRelative](classjuce_1_1Tolerance.html#ad479213ba8ea553da96bb27043f5e8d3 "Returns a copy of this Tolerance object with a new relative tolerance."), [approximatelyEqual](#a304d4714b8f29c2bc0b3981940932a8a "Returns true if the two floating-point numbers are approximately equal.")

References [juce::Tolerance< Type >::withRelative()](classjuce_1_1Tolerance.html#ad479213ba8ea553da96bb27043f5e8d3).

## [◆](#a304d4714b8f29c2bc0b3981940932a8a)approximatelyEqual() [1/2]

template<typename Type, std::enable\_if\_t< std::is\_floating\_point\_v< Type >, int > = 0>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::approximatelyEqual | ( | Type | *a*, | |  |  | Type | *b*, | |  |  | [Tolerance](classjuce_1_1Tolerance.html)< Type > | *tolerance* = [Tolerance](classjuce_1_1Tolerance.html)<Type>{} .withAbsolute (std::numeric\_limits<Type>::min()) .withRelative (std::numeric\_limits<Type>::epsilon()) ) | | constexpr |

Returns true if the two floating-point numbers are approximately equal.

If either a or b are not finite, returns exactlyEqual (a, b).

The default absolute tolerance is equal to the minimum normal value. This ensures differences that are subnormal are always considered equal. It is highly recommend this value is reviewed depending on the calculation being carried out. In general specifying an absolute value is useful when considering values close to zero. For example you might expect sin (pi) to return 0, but what it actually returns is close to the error of the value pi. Therefore, in this example it might be better to set the absolute tolerance to sin (pi).

The default relative tolerance is equal to the machine epsilon which is the difference between 1.0 and the next floating-point value that can be represented by Type. In most cases this value is probably reasonable. This value is multiplied by the largest absolute value of a and b so as to scale relatively according to the input parameters. For example, specifying a relative value of 0.05 will ensure values return equal if the difference between them is less than or equal to 5% of the larger of the two absolute values.

Parameters
:   |  |  |
    | --- | --- |
    | a | The first number to compare. |
    | b | The second number to compare. |
    | tolerance | An object that represents both absolute and relative tolerances when evaluating if a and b are equal. |

See also
:   [exactlyEqual](#a4b6bf8164808416cb5c5639b17cb019f "Equivalent to operator==, but suppresses float-equality warnings.")

Referenced by [juce::LowLevelGraphicsContext::drawEllipse()](classjuce_1_1LowLevelGraphicsContext.html#a3100ef52441323962da1e9a626a812cd), [juce::Line< ValueType >::getPointAlongLine()](classjuce_1_1Line.html#a51187ab86d069ebdd63da0d51f399af2), [juce::AudioProcessorGraph::Node::isBypassed()](classjuce_1_1AudioProcessorGraph_1_1Node.html#a858e572288334146d6c3f29e7514cacf), [juce::AnimatedPositionBehaviours::ContinuousWithMomentum::isStopped()](structjuce_1_1AnimatedPositionBehaviours_1_1ContinuousWithMomentum.html#a40abfe6155313111a536953c2ed3f19c), [jmap()](#a176b9aa90d87ebf3760967cebca8f5aa), [juce::dsp::Bias< FloatType >::setRampDurationSeconds()](classjuce_1_1dsp_1_1Bias.html#a8d23483e11ed39e28431f1f82ec43200), [juce::dsp::Gain< FloatType >::setRampDurationSeconds()](classjuce_1_1dsp_1_1Gain.html#ad5fc39d1e01ded52b44fd947711997b4), [juce::dsp::LogRampedValue< FloatType >::setTargetValue()](classjuce_1_1dsp_1_1LogRampedValue.html#ace695e37e6d72c88be57096c4fb9195f), [juce::SmoothedValue< FloatType, ValueSmoothingTypes::Linear >::setTargetValue()](classjuce_1_1SmoothedValue.html#affa9cda793d065c3b86f7246b24ccbe1), and [juce::SmoothedValue< FloatType, ValueSmoothingTypes::Linear >::SmoothedValue()](classjuce_1_1SmoothedValue.html#a94e2da26e156c02f5ea738f62ed0eec5).

## [◆](#a3b94eceb14eb5368f2d1c331c1d56b6e)approximatelyEqual() [2/2]

template<typename Type, std::enable\_if\_t<! std::is\_floating\_point\_v< Type >, int > = 0>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::approximatelyEqual | ( | Type | *a*, | |  |  | Type | *b* ) | | constexpr |

Special case for non-floating-point types that returns true if both are exactly equal.

## [◆](#aaeac2569ed143f39186bbaf5d2aae653)nextFloatUp()

template<typename FloatType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | FloatType juce::nextFloatUp | ( | FloatType | *value* | ) |  | | noexcept |

Returns the next representable value by FloatType in the direction of the largest representable value.

## [◆](#a5fc2512c5778beada279f36095309362)nextFloatDown()

template<typename FloatType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | FloatType juce::nextFloatDown | ( | FloatType | *value* | ) |  | | noexcept |

Returns the next representable value by FloatType in the direction of the lowest representable value.

## [◆](#a50060cafc2432519b7611476410dbe22)jmax() [1/4]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::jmax | ( | Type | *a*, | |  |  | Type | *b* ) | | constexpr |

Returns the larger of two values.

Referenced by [juce::Draggable3DOrientation::Draggable3DOrientation()](classjuce_1_1Draggable3DOrientation.html#a4a33b98b737402f7c2e1beb36e5bc2a5), [juce::Draggable3DOrientation::Draggable3DOrientation()](classjuce_1_1Draggable3DOrientation.html#a73a24669ac4b9bb4fc88f02d329ee68d), [juce::Rectangle< ValueType >::enlargeIfAdjacent()](classjuce_1_1Rectangle.html#a9a948029ec22aaacf603a28b9b667a81), [juce::Rectangle< ValueType >::expand()](classjuce_1_1Rectangle.html#a8eb38a43e80270a65f502220fe413d28), [juce::Rectangle< ValueType >::expanded()](classjuce_1_1Rectangle.html#afbbc509044e4de192a6cd1a9bf92f61a), [juce::Rectangle< ValueType >::findAreaContainingPoints()](classjuce_1_1Rectangle.html#a9524e8bdf90bbea04745fff3b4cf9bd9), [juce::Decibels::gainToDecibels()](classjuce_1_1Decibels.html#a9fabd8310cb49244128bbb51f92fbacb), [juce::Decibels::gainWithLowerBound()](classjuce_1_1Decibels.html#a0629c07c3479369a2c160960149af0f2), [juce::RectangleList< ValueType >::getBounds()](classjuce_1_1RectangleList.html#a12712a5c156807c5587543d98667e772), [juce::Rectangle< ValueType >::getIntersection()](classjuce_1_1Rectangle.html#a54496bfdea557d8b3b2ba29627bb6da2), [juce::Range< ValueType >::getIntersectionWith()](classjuce_1_1Range.html#a2fb94f6e541908e9266cd4ee0b892f6a), [juce::Rectangle< ValueType >::getLargestIntegerWithin()](classjuce_1_1Rectangle.html#a01e26364cf194303760b903ba74ea1e5), [juce::AudioBuffer< float >::getMagnitude()](classjuce_1_1AudioBuffer.html#a17fbbd33f2933e03ef43400e65adb68a), [juce::AudioBuffer< float >::getMagnitude()](classjuce_1_1AudioBuffer.html#a7a868cc4d72de67b1326e59a61f2e41f), [juce::dsp::Polynomial< FloatingType >::getProductWith()](classjuce_1_1dsp_1_1Polynomial.html#ace07bd7b7d9e20c5d14a75e0823b39f3), [juce::Rectangle< ValueType >::getUnion()](classjuce_1_1Rectangle.html#a9598c302b6014b5d41ebfae7ee64db58), [juce::Range< ValueType >::getUnionWith()](classjuce_1_1Range.html#ac3a232bda54d018b5e74b5e8e9172ab3), [juce::Range< ValueType >::getUnionWith()](classjuce_1_1Range.html#a98727ecd31aa39035c432de5aebf5370), [juce::Rectangle< ValueType >::intersectRectangle()](classjuce_1_1Rectangle.html#af5c23647affe42973a2da9a3581b127b), [juce::Rectangle< ValueType >::intersectRectangles()](classjuce_1_1Rectangle.html#a547a02a62ddb75c420542aa770144d42), [jmax()](#a6ae8117ee8b9c194df61fe68c5a66869), [juce::dsp::Chorus< SampleType >::process()](classjuce_1_1dsp_1_1Chorus.html#a7ef88c2f6a7ca7a2c8159abc58cc756d), [juce::Range< ValueType >::Range()](classjuce_1_1Range.html#a60f708ebde72386533ef0b9484c7336c), [juce::dsp::FIR::Filter< SampleType >::reset()](classjuce_1_1dsp_1_1FIR_1_1Filter.html#af63c66cc82bff8a8c8c4077ece955450), [juce::ResizableBorderComponent::Zone::resizeRectangleBy()](classjuce_1_1ResizableBorderComponent_1_1Zone.html#a422f0ae19841222ab5084ecaaa72a4d9), [juce::Rectangle< ValueType >::setLeft()](classjuce_1_1Rectangle.html#a08e329169acf9af19f1101c034062c19), [juce::Range< ValueType >::setLength()](classjuce_1_1Range.html#ad06725a7f9d678dcfacfd66844a29d98), [juce::Draggable3DOrientation::setRadius()](classjuce_1_1Draggable3DOrientation.html#a04e1c0ea28122f3ac9f33b1947bbbeb1), [juce::Rectangle< ValueType >::setTop()](classjuce_1_1Rectangle.html#a7429cdbdfaf0dc570c5207304eecee48), [juce::StandalonePluginHolder::showAudioSettingsDialog()](classjuce_1_1StandalonePluginHolder.html#a93aa79fde505e462ba85f926ef2b0968), [juce::StandaloneFilterWindow::StandaloneFilterWindow()](classjuce_1_1StandaloneFilterWindow.html#a5bad4ec5f659a33574a3e5394b9f29ef), [juce::Rectangle< ValueType >::transformedBy()](classjuce_1_1Rectangle.html#ae5537c887cd37dd4d3c4c518f59d4438), [juce::Rectangle< ValueType >::withBottom()](classjuce_1_1Rectangle.html#af12475c6eaf7648dc3bd381d6a9660b5), [juce::Rectangle< ValueType >::withHeight()](classjuce_1_1Rectangle.html#a1e96c0d27f839dc31fe06187a7d756ae), [juce::Rectangle< ValueType >::withLeft()](classjuce_1_1Rectangle.html#a27124b3a0a145689c44c0070a4196b95), [juce::Rectangle< ValueType >::withRight()](classjuce_1_1Rectangle.html#ae6f269fa59807be8aaddb7b68495e9d4), [juce::Rectangle< ValueType >::withSize()](classjuce_1_1Rectangle.html#abbc34b8c284edb153d0b150f350d292e), [juce::Range< ValueType >::withStart()](classjuce_1_1Range.html#af688dd779b901425dfbae625bdd6b511), [juce::Rectangle< ValueType >::withTop()](classjuce_1_1Rectangle.html#aee928522b5008c88e16f70d639486fa4), and [juce::Rectangle< ValueType >::withWidth()](classjuce_1_1Rectangle.html#ad3f83e96da82aa383fa5fb415c61b792).

## [◆](#a4c96c6e2233c7b0440d7e6a117046edc)jmax() [2/4]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::jmax | ( | Type | *a*, | |  |  | Type | *b*, | |  |  | Type | *c* ) | | constexpr |

Returns the larger of three values.

## [◆](#a6ae8117ee8b9c194df61fe68c5a66869)jmax() [3/4]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::jmax | ( | Type | *a*, | |  |  | Type | *b*, | |  |  | Type | *c*, | |  |  | Type | *d* ) | | constexpr |

Returns the larger of four values.

References [jmax()](#a50060cafc2432519b7611476410dbe22).

## [◆](#a31dc5897289f074362c29fe54016f2dd)jmin() [1/4]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::jmin | ( | Type | *a*, | |  |  | Type | *b* ) | | constexpr |

Returns the smaller of two values.

Referenced by [juce::Rectangle< ValueType >::constrainedWithin()](classjuce_1_1Rectangle.html#a65d7028a7e2a2854d6b89863528a06fb), [juce::dsp::AudioBlock< const SampleType >::copyTo()](classjuce_1_1dsp_1_1AudioBlock.html#a48451685198dae0a66b33911caa54e34), [juce::SelectedItemSet< SelectableItemType >::deselectAll()](classjuce_1_1SelectedItemSet.html#a6dc766cc350e4ac50b78273f9d2dfa30), [juce::Rectangle< ValueType >::enlargeIfAdjacent()](classjuce_1_1Rectangle.html#a9a948029ec22aaacf603a28b9b667a81), [juce::Rectangle< ValueType >::findAreaContainingPoints()](classjuce_1_1Rectangle.html#a9524e8bdf90bbea04745fff3b4cf9bd9), [juce::RectangleList< ValueType >::getBounds()](classjuce_1_1RectangleList.html#a12712a5c156807c5587543d98667e772), [juce::Rectangle< ValueType >::getIntersection()](classjuce_1_1Rectangle.html#a54496bfdea557d8b3b2ba29627bb6da2), [juce::Range< ValueType >::getIntersectionWith()](classjuce_1_1Range.html#a2fb94f6e541908e9266cd4ee0b892f6a), [juce::Rectangle< ValueType >::getUnion()](classjuce_1_1Rectangle.html#a9598c302b6014b5d41ebfae7ee64db58), [juce::Range< ValueType >::getUnionWith()](classjuce_1_1Range.html#ac3a232bda54d018b5e74b5e8e9172ab3), [juce::Range< ValueType >::getUnionWith()](classjuce_1_1Range.html#a98727ecd31aa39035c432de5aebf5370), [juce::Rectangle< ValueType >::intersectRectangle()](classjuce_1_1Rectangle.html#af5c23647affe42973a2da9a3581b127b), [juce::Rectangle< ValueType >::intersectRectangles()](classjuce_1_1Rectangle.html#a547a02a62ddb75c420542aa770144d42), [jmin()](#ac9be2bc0aead4393ecb499b05f7b1d15), [juce::dsp::Oscillator< SampleType >::process()](classjuce_1_1dsp_1_1Oscillator.html#a9d537f120ec2b1c83308f83cc130b744), [juce::dsp::Phaser< SampleType >::process()](classjuce_1_1dsp_1_1Phaser.html#a59e1735dd9bd8baa1a2cb8ea1040d6bb), [juce::dsp::ProcessorDuplicator< MonoProcessorType, StateType >::process()](structjuce_1_1dsp_1_1ProcessorDuplicator.html#a2e936b2db8ee2c1274085859a8362ffc), [juce::SingleThreadedAbstractFifo::read()](classjuce_1_1SingleThreadedAbstractFifo.html#a9cab457590bbaf2f30bc4dd8e729d30d), [juce::Rectangle< ValueType >::Rectangle()](classjuce_1_1Rectangle.html#a1bacf0b350fbb005aace3c7a870908e4), [juce::Rectangle< ValueType >::removeFromBottom()](classjuce_1_1Rectangle.html#a442335ef017f62704336a2ce3ffc2187), [juce::Rectangle< ValueType >::removeFromLeft()](classjuce_1_1Rectangle.html#aa0a6050d737d96fdd2abcab9e30de741), [juce::Rectangle< ValueType >::removeFromRight()](classjuce_1_1Rectangle.html#a2d1810f0e2dee05950a41102dc3d7731), [juce::Rectangle< ValueType >::removeFromTop()](classjuce_1_1Rectangle.html#a8c2405d2914324a03d2862b89f2c31fd), [juce::ResizableBorderComponent::Zone::resizeRectangleBy()](classjuce_1_1ResizableBorderComponent_1_1Zone.html#a422f0ae19841222ab5084ecaaa72a4d9), [juce::SelectedItemSet< SelectableItemType >::selectOnly()](classjuce_1_1SelectedItemSet.html#a72948d2b9e84582cf0c295ea01f0129a), [juce::Rectangle< ValueType >::setBottom()](classjuce_1_1Rectangle.html#a6299063a4d8ea9da87c32df82c7a1ae6), [juce::Rectangle< ValueType >::setRight()](classjuce_1_1Rectangle.html#a5e1ff90ec8b85d787faf79b05cdfd707), [juce::AudioBuffer< float >::setSize()](classjuce_1_1AudioBuffer.html#a11eff7c5108f1241e7e754ca4634bb15), [juce::Rectangle< ValueType >::transformedBy()](classjuce_1_1Rectangle.html#ae5537c887cd37dd4d3c4c518f59d4438), [juce::PixelARGB::unpremultiply()](classjuce_1_1PixelARGB.html#a9329fde930e00bea0d7e62e25d5451b6), [juce::Rectangle< ValueType >::withBottom()](classjuce_1_1Rectangle.html#af12475c6eaf7648dc3bd381d6a9660b5), [juce::Range< ValueType >::withEnd()](classjuce_1_1Range.html#a52ea6b508402a7fa2e272054fb8c9b32), [juce::Rectangle< ValueType >::withRight()](classjuce_1_1Rectangle.html#ae6f269fa59807be8aaddb7b68495e9d4), [juce::Line< ValueType >::withShortenedEnd()](classjuce_1_1Line.html#ad09b3e107afb33d3c525d79da49b1294), [juce::Line< ValueType >::withShortenedStart()](classjuce_1_1Line.html#a6920e282dd41abf6eafc99ae05eea173), and [juce::SingleThreadedAbstractFifo::write()](classjuce_1_1SingleThreadedAbstractFifo.html#ac4b3809dc966db02e0fd1cbb18b51944).

## [◆](#a028065db585210e1c375b369804456a6)jmin() [2/4]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::jmin | ( | Type | *a*, | |  |  | Type | *b*, | |  |  | Type | *c* ) | | constexpr |

Returns the smaller of three values.

## [◆](#ac9be2bc0aead4393ecb499b05f7b1d15)jmin() [3/4]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::jmin | ( | Type | *a*, | |  |  | Type | *b*, | |  |  | Type | *c*, | |  |  | Type | *d* ) | | constexpr |

Returns the smaller of four values.

References [jmin()](#a31dc5897289f074362c29fe54016f2dd).

## [◆](#a3008f211db495b28375125e8ca04f85d)jmap() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::jmap | ( | Type | *value0To1*, | |  |  | Type | *targetRangeMin*, | |  |  | Type | *targetRangeMax* ) | | constexpr |

Remaps a normalised value (between 0 and 1) to a target range.

This effectively returns (targetRangeMin + value0To1 \* (targetRangeMax - targetRangeMin)).

Referenced by [juce::dsp::LogRampedValue< FloatType >::getNextValue()](classjuce_1_1dsp_1_1LogRampedValue.html#a393cde7e7634535ae9599e8e3f7cf441), [juce::dsp::LookupTable< FloatType >::getUnchecked()](classjuce_1_1dsp_1_1LookupTable.html#a3c66daa2117e46c6171a5b39bd631f79), and [juce::dsp::LogRampedValue< FloatType >::skip()](classjuce_1_1dsp_1_1LogRampedValue.html#a76f52db5dea5bcc9fa198bf612f0fbda).

## [◆](#a176b9aa90d87ebf3760967cebca8f5aa)jmap() [2/2]

template<typename Type>

|  |  |  |  |
| --- | --- | --- | --- |
| Type juce::jmap | ( | Type | *sourceValue*, |
|  |  | Type | *sourceRangeMin*, |
|  |  | Type | *sourceRangeMax*, |
|  |  | Type | *targetRangeMin*, |
|  |  | Type | *targetRangeMax* ) |

Remaps a value from a source range to a target range.

References [approximatelyEqual()](#a304d4714b8f29c2bc0b3981940932a8a), and [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

## [◆](#a09c2d0f22904529a78f5d169a0191086)mapToLog10()

template<typename Type>

|  |  |  |  |
| --- | --- | --- | --- |
| Type juce::mapToLog10 | ( | Type | *value0To1*, |
|  |  | Type | *logRangeMin*, |
|  |  | Type | *logRangeMax* ) |

Remaps a normalised value (between 0 and 1) to a logarithmic target range.

The entire target range must be greater than zero.

See also
:   [mapFromLog10](#af87d6630eda15e6f0e91aa816cd5bb64 "Remaps a logarithmic value in a target range to a normalised value (between 0 and 1).")

[mapToLog10](#a09c2d0f22904529a78f5d169a0191086) (0.5, 0.4, 40.0) == 4.0

[juce::mapToLog10](#a09c2d0f22904529a78f5d169a0191086)

Type mapToLog10(Type value0To1, Type logRangeMin, Type logRangeMax)

Remaps a normalised value (between 0 and 1) to a logarithmic target range.

**Definition** juce\_MathsFunctions.h:402

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

Referenced by [juce::dsp::Phaser< SampleType >::process()](classjuce_1_1dsp_1_1Phaser.html#a59e1735dd9bd8baa1a2cb8ea1040d6bb).

## [◆](#af87d6630eda15e6f0e91aa816cd5bb64)mapFromLog10()

template<typename Type>

|  |  |  |  |
| --- | --- | --- | --- |
| Type juce::mapFromLog10 | ( | Type | *valueInLogRange*, |
|  |  | Type | *logRangeMin*, |
|  |  | Type | *logRangeMax* ) |

Remaps a logarithmic value in a target range to a normalised value (between 0 and 1).

The entire target range must be greater than zero.

See also
:   [mapToLog10](#a09c2d0f22904529a78f5d169a0191086 "Remaps a normalised value (between 0 and 1) to a logarithmic target range.")

[mapFromLog10](#af87d6630eda15e6f0e91aa816cd5bb64) (4.0, 0.4, 40.0) == 0.5

[juce::mapFromLog10](#af87d6630eda15e6f0e91aa816cd5bb64)

Type mapFromLog10(Type valueInLogRange, Type logRangeMin, Type logRangeMax)

Remaps a logarithmic value in a target range to a normalised value (between 0 and 1).

**Definition** juce\_MathsFunctions.h:424

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

## [◆](#ae75dd9513ac3072662e61bc52cc968a3)findMinimum()

template<typename Type, typename Size>

|  |  |  |  |
| --- | --- | --- | --- |
| Type juce::findMinimum | ( | const Type \* | *data*, |
|  |  | Size | *numValues* ) |

Scans an array of values, returning the minimum value that it contains.

## [◆](#a9b6e3284a560d05faf38853ad6591b4d)findMaximum()

template<typename Type, typename Size>

|  |  |  |  |
| --- | --- | --- | --- |
| Type juce::findMaximum | ( | const Type \* | *values*, |
|  |  | Size | *numValues* ) |

Scans an array of values, returning the maximum value that it contains.

## [◆](#a35842fd5760cf0d0062e60fa3b12cdc7)findMinAndMax()

template<typename Type>

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::findMinAndMax | ( | const Type \* | *values*, |
|  |  | int | *numValues*, |
|  |  | Type & | *lowest*, |
|  |  | Type & | *highest* ) |

Scans an array of values, returning the minimum and maximum values that it contains.

## [◆](#a595f2864812b76f88ed833402d0dfc93)jlimit()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type juce::jlimit | ( | Type | *lowerLimit*, | |  |  | Type | *upperLimit*, | |  |  | Type | *valueToConstrain* ) | | noexcept |

Constrains a value to keep it within a given range.

This will check that the specified value lies between the lower and upper bounds specified, and if not, will return the nearest value that would be in-range. Effectively, it's like calling jmax (lowerLimit, jmin (upperLimit, value)).

Note that it expects that lowerLimit <= upperLimit. If this isn't true, the results will be unpredictable.

Parameters
:   |  |  |
    | --- | --- |
    | lowerLimit | the minimum value to return |
    | upperLimit | the maximum value to return |
    | valueToConstrain | the value to try to return |

Returns
:   the closest value to valueToConstrain which lies between lowerLimit and upperLimit (inclusive)

See also
:   [jmin](#a31dc5897289f074362c29fe54016f2dd "Returns the smaller of two values."), [jmax](#a50060cafc2432519b7611476410dbe22 "Returns the larger of two values."), [jmap](#a3008f211db495b28375125e8ca04f85d "Remaps a normalised value (between 0 and 1) to a target range.")

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

Referenced by [juce::Range< ValueType >::clipValue()](classjuce_1_1Range.html#aa9c9406a72c6d909f2b6c283d4697fd2), [juce::ProgressBar::colourChanged()](classjuce_1_1ProgressBar.html#a48b4986776c6bbfd65e4f6d5d6b8dab3), [juce::Range< ValueType >::constrainRange()](classjuce_1_1Range.html#a04bb5e34b42870782af8f74b9cd5f4b6), [juce::Line< ValueType >::findNearestProportionalPositionTo()](classjuce_1_1Line.html#a751ecc96d6b7caa2358feb1f43e397b3), [juce::Rectangle< ValueType >::getConstrainedPoint()](classjuce_1_1Rectangle.html#aa36fdffb02f5680a7f48e4fd7685369c), [juce::dsp::Phaser< SampleType >::process()](classjuce_1_1dsp_1_1Phaser.html#a59e1735dd9bd8baa1a2cb8ea1040d6bb), [juce::dsp::LookupTableTransform< FloatType >::processSample()](classjuce_1_1dsp_1_1LookupTableTransform.html#a6691d567d36f8b863805086205cebdbe), [juce::Array< SelectableItemType >::removeRange()](classjuce_1_1Array.html#a46066846ecdf5f637b5c99746c9af0a7), [juce::OwnedArray< ObjectClass, TypeOfCriticalSectionToUse >::removeRange()](classjuce_1_1OwnedArray.html#aeaeef66eb347abe0dea94b2150fe17e9), [juce::ReferenceCountedArray< ObjectClass, TypeOfCriticalSectionToUse >::removeRange()](classjuce_1_1ReferenceCountedArray.html#abce80c095b3017eddaadc2baf00d382b), [juce::MPEKeyboardComponent::setLift()](classjuce_1_1MPEKeyboardComponent.html#a5e0a975e405c56e5cf83b46b351a8601), [juce::MPEKeyboardComponent::setPressure()](classjuce_1_1MPEKeyboardComponent.html#a18bbacec6dbbb6b765877787b373ace4), [juce::MPEKeyboardComponent::setVelocity()](classjuce_1_1MPEKeyboardComponent.html#a6a6c673dcbc12014d93616e6c28c3c8a), [juce::StandaloneFilterWindow::StandaloneFilterWindow()](classjuce_1_1StandaloneFilterWindow.html#a5bad4ec5f659a33574a3e5394b9f29ef), and [juce::Thread::RealtimeOptions::withPriority()](structjuce_1_1Thread_1_1RealtimeOptions.html#abd485762b8d17e7bb52817df6f093f81).

## [◆](#abc30634da20365f6da8973f91b6b1acd)isPositiveAndBelow() [1/2]

template<typename Type1, typename Type2>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::isPositiveAndBelow | ( | Type1 | *valueToTest*, | |  |  | Type2 | *upperLimit* ) | | noexcept |

Returns true if a value is at least zero, and also below a specified upper limit.

This is basically a quicker way to write:

valueToTest >= 0 && valueToTest < upperLimit

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

Referenced by [juce::AudioBuffer< float >::addFrom()](classjuce_1_1AudioBuffer.html#a83d8744d085b74c9d9d5722539bfeef8), [juce::AudioBuffer< float >::addFrom()](classjuce_1_1AudioBuffer.html#af1cfeae4e50f8abcfedf130c5021b377), [juce::AudioBuffer< float >::addFromWithRamp()](classjuce_1_1AudioBuffer.html#a74e87ddca4fee803cfbf0ecfa55ef53f), [juce::AudioBuffer< float >::addSample()](classjuce_1_1AudioBuffer.html#a3e9d8ac55b314900448350b18e35a69a), [juce::dsp::AudioBlock< const SampleType >::addSample()](classjuce_1_1dsp_1_1AudioBlock.html#acecb91b8cfdc35c40aa3c6a50cc14428), [juce::AudioBuffer< float >::applyGain()](classjuce_1_1AudioBuffer.html#af94d604ed2443d6a064c5e485acb9696), [juce::AudioBuffer< float >::applyGainRamp()](classjuce_1_1AudioBuffer.html#a673daec6c68866605c0421466d0b144a), [juce::AudioBuffer< float >::clear()](classjuce_1_1AudioBuffer.html#a605a7aa5292261344f58a2d6f9fa28fb), [juce::AudioBuffer< float >::copyFrom()](classjuce_1_1AudioBuffer.html#a6ecf724b9b3b123c0ed411dea5ea54da), [juce::AudioBuffer< float >::copyFrom()](classjuce_1_1AudioBuffer.html#a47c84700e6290b93b2ce3258f2ffe963), [juce::AudioBuffer< float >::copyFrom()](classjuce_1_1AudioBuffer.html#a65330417783502a3e162a43ec7941f01), [juce::AudioBuffer< float >::copyFromWithRamp()](classjuce_1_1AudioBuffer.html#a3de64aa6f3d9fe7b5e303de8c8af76d4), [juce::AudioBuffer< float >::findMinMax()](classjuce_1_1AudioBuffer.html#a2d717ef40721e47ddf280d998d322984), [juce::AudioBuffer< float >::getMagnitude()](classjuce_1_1AudioBuffer.html#a17fbbd33f2933e03ef43400e65adb68a), [juce::AudioProcessor::BusesLayout::getNumChannels()](structjuce_1_1AudioProcessor_1_1BusesLayout.html#a99947b62b805a320454db8d908850178), [juce::LegacyAudioParametersWrapper::getParamForIndex()](classjuce_1_1LegacyAudioParametersWrapper.html#a58752ec4e7850c36d2f8037a958508be), [juce::AudioBuffer< float >::getReadPointer()](classjuce_1_1AudioBuffer.html#a90e93c621ec402fba9e734010257ed61), [juce::AudioBuffer< float >::getReadPointer()](classjuce_1_1AudioBuffer.html#a2ff88bcf5fc8d99c09095add4ef32618), [juce::AudioBuffer< float >::getRMSLevel()](classjuce_1_1AudioBuffer.html#a428c8315cb6e58687d9c611dc25eb9f1), [juce::AudioBuffer< float >::getSample()](classjuce_1_1AudioBuffer.html#a211bf6d31642ffd746ee4f58d6cc6aa1), [juce::dsp::AudioBlock< const SampleType >::getSample()](classjuce_1_1dsp_1_1AudioBlock.html#a9dddfc107f487c54272f53d0771da09f), [juce::dsp::LookupTable< FloatType >::getUnchecked()](classjuce_1_1dsp_1_1LookupTable.html#a3c66daa2117e46c6171a5b39bd631f79), [juce::ArrayBase< ElementType, TypeOfCriticalSectionToUse >::getValueWithDefault()](classjuce_1_1ArrayBase.html#a8731ffd47b6a42395e83c7a67a68dc3f), [juce::AudioBuffer< float >::getWritePointer()](classjuce_1_1AudioBuffer.html#a44a51d08dcb5ce768fa34bbd39eac91c), [juce::AudioBuffer< float >::getWritePointer()](classjuce_1_1AudioBuffer.html#a5b04fea66b214bd08d441e961b5444ea), [juce::EdgeTable::iterate()](classjuce_1_1EdgeTable.html#a84609fcaf7ad9fc9f54061ec5fce3b7f), [juce::HashMap< KeyType, ValueType, HashFunctionType, TypeOfCriticalSectionToUse >::Iterator](classjuce_1_1HashMap.html#a8378215c88c684d360158d869e3f0c49), [juce::ArrayBase< ElementType, TypeOfCriticalSectionToUse >::move()](classjuce_1_1ArrayBase.html#aa78236da203be37c16a788fdfceaaa47), [juce::ArrayBase< ElementType, TypeOfCriticalSectionToUse >::operator[]()](classjuce_1_1ArrayBase.html#a2d76a4a5b4c57df3622ff1837cd06dc7), [juce::ArrayBase< ElementType, TypeOfCriticalSectionToUse >::operator[]()](classjuce_1_1ArrayBase.html#acf98b16299f51e087bd583c694ff873f), [juce::dsp::LookupTableTransform< FloatType >::processSample()](classjuce_1_1dsp_1_1LookupTableTransform.html#a6691d567d36f8b863805086205cebdbe), [juce::Array< SelectableItemType >::remove()](classjuce_1_1Array.html#a2518caca64cfa38d5355a85bd353039d), [juce::Array< SelectableItemType >::remove()](classjuce_1_1Array.html#a4ced2c6d00e0cfd1707538fe0e42483b), [juce::OwnedArray< ObjectClass, TypeOfCriticalSectionToUse >::remove()](classjuce_1_1OwnedArray.html#a42ee9d1736bbdfe4849011699bae6f19), [juce::ReferenceCountedArray< ObjectClass, TypeOfCriticalSectionToUse >::remove()](classjuce_1_1ReferenceCountedArray.html#a54053a8af9b8d22b03582d2f4a8812d7), [juce::Array< SelectableItemType >::removeAndReturn()](classjuce_1_1Array.html#a7ab693285f4397933279991b4d66cadb), [juce::OwnedArray< ObjectClass, TypeOfCriticalSectionToUse >::removeAndReturn()](classjuce_1_1OwnedArray.html#a1994f107f15bc0937c3d6e4faf4a7f30), [juce::ReferenceCountedArray< ObjectClass, TypeOfCriticalSectionToUse >::removeAndReturn()](classjuce_1_1ReferenceCountedArray.html#ac270ec6cc2619ed16603698b1231dea7), [juce::AudioBuffer< float >::reverse()](classjuce_1_1AudioBuffer.html#a7c33b8bb07cc63edf4371e250cf2befa), [juce::AudioBuffer< float >::setSample()](classjuce_1_1AudioBuffer.html#a839f72fa71b7da293306aef58443fae2), [juce::dsp::AudioBlock< const SampleType >::setSample()](classjuce_1_1dsp_1_1AudioBlock.html#a3dfc75cc60b9c74176f0709d45621d7a), [juce::Array< SelectableItemType >::setUnchecked()](classjuce_1_1Array.html#a0d99eb112e07eb1c189b2bf76f0dfbbb), [juce::ArrayBase< ElementType, TypeOfCriticalSectionToUse >::swap()](classjuce_1_1ArrayBase.html#a6296cf2357a45112dad06a8520f991af), [juce::ReferenceCountedArray< ObjectClass, TypeOfCriticalSectionToUse >::swap()](classjuce_1_1ReferenceCountedArray.html#a762c041e537e398ef694cb4660b5c360), and [juce::midi\_ci::ChannelAddress::withGroup()](classjuce_1_1midi__ci_1_1ChannelAddress.html#a23e12155c8e611cd53cf427a6c0b5c58).

## [◆](#adcfaa5f9cef2ac5f1e245c431190c63d)isPositiveAndBelow() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::isPositiveAndBelow | ( | int | *valueToTest*, | |  |  | Type | *upperLimit* ) | | noexcept |

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

## [◆](#ab1d6f54b421a15286f67a9b737172be8)isPositiveAndNotGreaterThan() [1/2]

template<typename Type1, typename Type2>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::isPositiveAndNotGreaterThan | ( | Type1 | *valueToTest*, | |  |  | Type2 | *upperLimit* ) | | noexcept |

Returns true if a value is at least zero, and also less than or equal to a specified upper limit.

This is basically a quicker way to write:

valueToTest >= 0 && valueToTest <= upperLimit

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

Referenced by [juce::Thread::RealtimeOptions::withPriority()](structjuce_1_1Thread_1_1RealtimeOptions.html#abd485762b8d17e7bb52817df6f093f81).

## [◆](#aab2533916055ad77f2926aff7170276a)isPositiveAndNotGreaterThan() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::isPositiveAndNotGreaterThan | ( | int | *valueToTest*, | |  |  | Type | *upperLimit* ) | | noexcept |

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

## [◆](#a09b8dd16f00407a05e1eef90a3b941b8)isWithin()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::isWithin | ( | Type | *a*, | |  |  | Type | *b*, | |  |  | Type | *tolerance* ) | | noexcept |

Computes the absolute difference between two values and returns true if it is less than or equal to a given tolerance, otherwise it returns false.

## [◆](#af0e7f88f33180df5f8f74d53290e11fc)roundToInt() [1/2]

template<typename FloatType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::roundToInt | ( | const FloatType | *value* | ) |  | | noexcept |

Fast floating-point-to-integer conversion.

This is faster than using the normal c++ cast to convert a float to an int, and it will round the value to the nearest integer, rather than rounding it down like the normal cast does.

Note that this routine gets its speed at the expense of some accuracy, and when rounding values whose floating point component is exactly 0.5, odd numbers and even numbers will be rounded up or down differently.

Referenced by [juce::AudioParameterInt::get()](classjuce_1_1AudioParameterInt.html#a372bf4c0019d8bdcdf6f4d988a25165d), [juce::AudioParameterChoice::getIndex()](classjuce_1_1AudioParameterChoice.html#ac9ac1171f8477f67b3c8ca5758e26c52), [juce::Point< ValueType >::roundToInt()](classjuce_1_1Point.html#a52e33d9cf888f329558b6cf3f2e2475e), [roundToIntAccurate()](#a4c1e63265408008585efe6ea3d5c01d2), [juce::Rectangle< ValueType >::toNearestInt()](classjuce_1_1Rectangle.html#a4f5fc754b8b371ffa0c61eb5c4ad43e0), and [juce::Rectangle< ValueType >::toNearestIntEdges()](classjuce_1_1Rectangle.html#a6f65ce3bc68f97d0900db563007f2a1a).

## [◆](#aff00f85495e6ebea4ed5e370d7b0131b)roundToInt() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::roundToInt | ( | int | *value* | ) |  | | inlinenoexcept |

## [◆](#a4c1e63265408008585efe6ea3d5c01d2)roundToIntAccurate()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::roundToIntAccurate | ( | double | *value* | ) |  | | inlinenoexcept |

Fast floating-point-to-integer conversion.

This is a slightly slower and slightly more accurate version of [roundToInt()](#af0e7f88f33180df5f8f74d53290e11fc "Fast floating-point-to-integer conversion."). It works fine for values above zero, but negative numbers are rounded the wrong way.

References [roundToInt()](#af0e7f88f33180df5f8f74d53290e11fc).

## [◆](#adb05d0ca90e32746526e36890ac88cd2)truncatePositiveToUnsignedInt()

template<typename FloatType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | unsigned int juce::truncatePositiveToUnsignedInt | ( | FloatType | *value* | ) |  | | noexcept |

Truncates a positive floating-point number to an unsigned int.

This is generally faster than static\_cast<unsigned int> (std::floor (x)) but it only works for positive numbers small enough to be represented as an unsigned int.

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

Referenced by [juce::dsp::LookupTable< FloatType >::getUnchecked()](classjuce_1_1dsp_1_1LookupTable.html#a3c66daa2117e46c6171a5b39bd631f79).

## [◆](#ac7b78457a57621ee9894192ebfeeeeeb)isPowerOfTwo()

template<typename IntegerType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::isPowerOfTwo | ( | IntegerType | *value* | ) |  | | constexpr |

Returns true if the specified integer is a power-of-two.

Referenced by [juce::SingleThreadedAbstractFifo::SingleThreadedAbstractFifo()](classjuce_1_1SingleThreadedAbstractFifo.html#a30006e3c0398fd90c7e546f7448abb19).

## [◆](#a662705b6a3d6c4ae9aa32cb82525caa3)nextPowerOfTwo()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::nextPowerOfTwo | ( | int | *n* | ) |  | | inlinenoexcept |

Returns the smallest power-of-two which is equal to or greater than the given integer.

## [◆](#a3a831534f193f8d5fae5d9fe5ef7bb9e)findHighestSetBit()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::findHighestSetBit | ( | [uint32](#a49503ea465acbe79f78e29642fdee050) | *n* | ) |  | | noexcept |

Returns the index of the highest set bit in a (non-zero) number.

So for n=3 this would return 1, for n=7 it returns 2, etc. An input value of 0 is illegal!

## [◆](#a8c3287a56d73d7a1120f1d29daa01db6)countNumberOfBits() [1/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::countNumberOfBits | ( | [uint32](#a49503ea465acbe79f78e29642fdee050) | *n* | ) |  | | constexprnoexcept |

Returns the number of bits in a 32-bit integer.

Referenced by [countNumberOfBits()](#ab31876dd216afa752fd1113e1661e964).

## [◆](#ab31876dd216afa752fd1113e1661e964)countNumberOfBits() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::countNumberOfBits | ( | [uint64](#a2a831a96019763c93ef9acd9b7d5e975) | *n* | ) |  | | constexprnoexcept |

Returns the number of bits in a 64-bit integer.

References [countNumberOfBits()](#a8c3287a56d73d7a1120f1d29daa01db6).

## [◆](#ae3f33c2c399f0ce0108bec076cdf005c)negativeAwareModulo()

template<typename IntegerType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | IntegerType juce::negativeAwareModulo | ( | IntegerType | *dividend*, | |  |  | const IntegerType | *divisor* ) | | noexcept |

Performs a modulo operation, but can cope with the dividend being negative.

The divisor must be greater than zero.

References [jassert](juce__PlatformDefs_8h.html#a1f96ab6751237979b907a54f52a7296a).

## [◆](#a748079a751548275ce9044d0da42f7e6)square()

template<typename NumericType>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | NumericType juce::square | ( | NumericType | *n* | ) |  | | inlineconstexprnoexcept |

Returns the square of its argument.

## [◆](#a6c80b46d9434451c9f939e6829b3d8d5)writeLittleEndianBitsInBuffer()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::writeLittleEndianBitsInBuffer | ( | void \* | *targetBuffer*, | |  |  | [uint32](#a49503ea465acbe79f78e29642fdee050) | *startBit*, | |  |  | [uint32](#a49503ea465acbe79f78e29642fdee050) | *numBits*, | |  |  | [uint32](#a49503ea465acbe79f78e29642fdee050) | *value* ) | | noexcept |

Writes a number of bits into a memory buffer at a given bit index.

The buffer is treated as a sequence of 8-bit bytes, and the value is encoded in little-endian order, so for example if startBit = 10, and numBits = 11 then the lower 6 bits of the value would be written into bits 2-8 of targetBuffer[1], and the upper 5 bits of value into bits 0-5 of targetBuffer[2].

See also
:   [readLittleEndianBitsInBuffer](#a179c5bf82e7b36e27654ac16e8912b1e "Reads a number of bits from a buffer at a given bit index.")

## [◆](#a179c5bf82e7b36e27654ac16e8912b1e)readLittleEndianBitsInBuffer()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [uint32](#a49503ea465acbe79f78e29642fdee050) juce::readLittleEndianBitsInBuffer | ( | const void \* | *sourceBuffer*, | |  |  | [uint32](#a49503ea465acbe79f78e29642fdee050) | *startBit*, | |  |  | [uint32](#a49503ea465acbe79f78e29642fdee050) | *numBits* ) | | noexcept |

Reads a number of bits from a buffer at a given bit index.

The buffer is treated as a sequence of 8-bit bytes, and the value is encoded in little-endian order, so for example if startBit = 10, and numBits = 11 then the lower 6 bits of the result would be read from bits 2-8 of sourceBuffer[1], and the upper 5 bits of the result from bits 0-5 of sourceBuffer[2].

See also
:   [writeLittleEndianBitsInBuffer](#a6c80b46d9434451c9f939e6829b3d8d5 "Writes a number of bits into a memory buffer at a given bit index.")

## [◆](#a6ac068bd7824576b18ece8f1b4aa63b8)toUnderlyingType()

template<typename T>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | auto juce::toUnderlyingType | ( | T | *t* | ) | -> std::enable\_if\_t< std::is\_enum\_v< T >, std::underlying\_type\_t< T > > | | constexpr |

Converts an enum to its underlying integral type.

Similar to std::to\_underlying, which is only available in C++23 and above.

Referenced by [juce::midi\_ci::operator<()](namespacejuce_1_1midi__ci.html#a8efffe64724e8ed929074ee54b43a3f3).

## [◆](#af98f1c01dcdb77b71fbd0c4cab285321)zeromem()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::zeromem | ( | void \* | *memory*, | |  |  | size\_t | *numBytes* ) | | inlinenoexcept |

Fills a block of memory with zeros.

Referenced by [juce::SpeakerMappings::channelSetToVstArrangement()](structjuce_1_1SpeakerMappings.html#ae1af9d83ab7845970cf1495dcc7b1e30), [juce::dsp::Matrix< ElementType >::clear()](classjuce_1_1dsp_1_1Matrix.html#aec19a8b5be53e56ce40cd5f676d68ffe), [juce::HeapBlock< char, true >::clear()](classjuce_1_1HeapBlock.html#a443478c6c85b1c70c2139804165f75f8), [juce::AudioFormatReader::clearSamplesBeyondAvailableLength()](classjuce_1_1AudioFormatReader.html#a706e277d2facec0faf57d0425c9f7f26), and [juce::SpeakerMappings::VstSpeakerConfigurationHolder::VstSpeakerConfigurationHolder()](classjuce_1_1SpeakerMappings_1_1VstSpeakerConfigurationHolder.html#a54d835bd59a7421be5ec6aa8a3301231).

## [◆](#a11d8fa1921494e90708d443dea17a1b8)zerostruct()

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::zerostruct | ( | Type & | *structure* | ) |  | | inlinenoexcept |

Overwrites a structure or object with zeros.

## [◆](#aa4426beeb515d695c582eb4a9f0180ba)deleteAndZero()

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::deleteAndZero | ( | Type & | *pointer* | ) |  | | inline |

Delete an object pointer, and sets the pointer to null.

Remember that it's not good c++ practice to use delete directly - always try to use a std::unique\_ptr or other automatic lifetime-management system rather than resorting to deleting raw pointers!

## [◆](#af5416d2ea6c2187dca7b5f563a4daba9)snapPointerToAlignment()

template<typename Type, typename IntegerType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type \* juce::snapPointerToAlignment | ( | Type \* | *basePointer*, | |  |  | IntegerType | *alignmentBytes* ) | | inlinenoexcept |

A handy function to round up a pointer to the nearest multiple of a given number of bytes.

alignmentBytes must be a power of two.

Referenced by [juce::dsp::AudioBlock< const SampleType >::AudioBlock()](classjuce_1_1dsp_1_1AudioBlock.html#ada827d3baa6f47bafd57e398dde7b09f), [juce::dsp::SIMDRegister< MaskType >::getNextSIMDAlignedPtr()](structjuce_1_1dsp_1_1SIMDRegister.html#a44b6a2501f52dce394e4438f44924516), and [juce::dsp::FIR::Filter< SampleType >::reset()](classjuce_1_1dsp_1_1FIR_1_1Filter.html#af63c66cc82bff8a8c8c4077ece955450).

## [◆](#a615b02f323ec622a1f8acd9aa481c671)getAddressDifference()

template<typename Type1, typename Type2>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | int juce::getAddressDifference | ( | Type1 \* | *pointer1*, | |  |  | Type2 \* | *pointer2* ) | | inlinenoexcept |

A handy function which returns the difference between any two pointers, in bytes.

The address of the second pointer is subtracted from the first, and the difference in bytes is returned.

Referenced by [juce::CharacterFunctions::copyWithDestByteLimit()](classjuce_1_1CharacterFunctions.html#a2c2e57f557f07f6c95bd45f578aaf186).

## [◆](#a05201398bede78f653900dccb99eebb2)createCopyIfNotNull()

template<class Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | Type \* juce::createCopyIfNotNull | ( | const Type \* | *objectToCopy* | ) |  | | inline |

If a pointer is non-null, this returns a new copy of the object that it points to, or safely returns nullptr if the pointer is null.

Referenced by [juce::OwnedArray< ObjectClass, TypeOfCriticalSectionToUse >::addCopiesOf()](classjuce_1_1OwnedArray.html#a3cbd99958a578dd81981d20929124290).

## [◆](#a86f5ca40c4c6fac5dc67ec865cc32e37)readUnaligned()

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | Type juce::readUnaligned | ( | const void \* | *srcPtr* | ) |  | | inlinenoexcept |

A handy function to read un-aligned memory without a performance penalty or bus-error.

Referenced by [juce::ARAHostModel::ConversionFunctions< A, B >::fromHostRef()](structjuce_1_1ARAHostModel_1_1ConversionFunctions.html#a07b38c03365a17ee647bfe94f43e31e1), and [juce::ARAHostModel::ConversionFunctions< A, B >::toHostRef()](structjuce_1_1ARAHostModel_1_1ConversionFunctions.html#a33724409dcd35a080c0e2b063317c34a).

## [◆](#adede49b61948e057e3e6629d33cb0197)writeUnaligned()

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | void juce::writeUnaligned | ( | void \* | *dstPtr*, | |  |  | Type | *value* ) | | inlinenoexcept |

A handy function to write un-aligned memory without a performance penalty or bus-error.

## [◆](#aa7136f7df4adeb0b328b6c07d71da3d0)unalignedPointerCast() [1/2]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | Type juce::unalignedPointerCast | ( | void \* | *ptr* | ) |  | | inlinenoexcept |

Casts a pointer to another type via void\*, which suppresses the cast-align warning which sometimes arises when casting pointers to types with different alignment.

You should only use this when you know for a fact that the input pointer points to a region that has suitable alignment for Type, e.g. regions returned from malloc/calloc that should be suitable for any non-over-aligned type.

Referenced by [addBytesToPointer()](#ad7537353789c69f982b9cd9c5bb95356), [addBytesToPointer()](#aa6e677228da99a27ee130c13ff5ff533), [juce::dsp::AudioBlock< const SampleType >::AudioBlock()](classjuce_1_1dsp_1_1AudioBlock.html#ada827d3baa6f47bafd57e398dde7b09f), [juce::MidiDataConcatenator::pushMidiData()](classjuce_1_1MidiDataConcatenator.html#a94c40c5616b34ba1ebee7669a93576b1), and [juce::AudioBuffer< float >::setSize()](classjuce_1_1AudioBuffer.html#a11eff7c5108f1241e7e754ca4634bb15).

## [◆](#ab714e8a71bf90948f248f084ad6cca99)unalignedPointerCast() [2/2]

template<typename Type>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | Type juce::unalignedPointerCast | ( | const void \* | *ptr* | ) |  | | inlinenoexcept |

Casts a pointer to another type via void\*, which suppresses the cast-align warning which sometimes arises when casting pointers to types with different alignment.

You should only use this when you know for a fact that the input pointer points to a region that has suitable alignment for Type, e.g. regions returned from malloc/calloc that should be suitable for any non-over-aligned type.

## [◆](#aa6e677228da99a27ee130c13ff5ff533)addBytesToPointer() [1/2]

template<typename Type, typename IntegerType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Type \* juce::addBytesToPointer | ( | Type \* | *basePointer*, | |  |  | IntegerType | *bytes* ) | | inlinenoexcept |

A handy function which adds a number of bytes to any type of pointer and returns the result.

This can be useful to avoid casting pointers to a char\* and back when you want to move them by a specific number of bytes,

References [unalignedPointerCast()](#aa7136f7df4adeb0b328b6c07d71da3d0).

Referenced by [juce::String::appendCharPointer()](classjuce_1_1String.html#a3a0e5773850c2829cd80a9251226e464), [juce::String::appendCharPointer()](classjuce_1_1String.html#aa3948f35d9b74923d26c8491d8dc5485), [juce::dsp::AudioBlock< const SampleType >::AudioBlock()](classjuce_1_1dsp_1_1AudioBlock.html#ada827d3baa6f47bafd57e398dde7b09f), [juce::AudioData::ConverterInstance< SourceSampleType, DestSampleType >::convertSamples()](classjuce_1_1AudioData_1_1ConverterInstance.html#a61e8005f677643a90dd6d24ee83e128d), [juce::AudioData::deinterleaveSamples()](classjuce_1_1AudioData.html#afe0a969780d505c74ee1b81b29f32b31), [juce::AudioData::interleaveSamples()](classjuce_1_1AudioData.html#a01434bcfbc7b46ec03cfce76e0ba6bec), [juce::AudioFormatReader::ReadHelper< DestSampleType, SourceSampleType, SourceEndianness >::read()](structjuce_1_1AudioFormatReader_1_1ReadHelper.html#a8ffd68fc60bc0efd517a6b2d14a1022c), [juce::MemoryMappedAudioFormatReader::sampleToPointer()](classjuce_1_1MemoryMappedAudioFormatReader.html#a9556d3263b15af9c43bca8c9fcd37034), [juce::MemoryMappedAudioFormatReader::scanMinAndMaxInterleaved()](classjuce_1_1MemoryMappedAudioFormatReader.html#ab8dfe1f4b8875a1f084a362f56baf849), and [juce::AudioFormatWriter::WriteHelper< DestSampleType, SourceSampleType, DestEndianness >::write()](structjuce_1_1AudioFormatWriter_1_1WriteHelper.html#a3374d1710418d790e9e997e9c5d5dd14).

## [◆](#ad7537353789c69f982b9cd9c5bb95356)addBytesToPointer() [2/2]

template<typename Type, typename IntegerType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | const Type \* juce::addBytesToPointer | ( | const Type \* | *basePointer*, | |  |  | IntegerType | *bytes* ) | | inlinenoexcept |

A handy function which adds a number of bytes to any type of pointer and returns the result.

This can be useful to avoid casting pointers to a char\* and back when you want to move them by a specific number of bytes,

References [unalignedPointerCast()](#aa7136f7df4adeb0b328b6c07d71da3d0).

## [◆](#af6c1b0ef25109c6c86fbfb98e7b6d4b7)rawToUniquePtr()

template<typename T>

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| std::unique\_ptr< T > juce::rawToUniquePtr | ( | T \* | *ptr* | ) |  |

Converts an owning raw pointer into a unique\_ptr, deriving the type of the unique\_ptr automatically.

This should only be used with pointers to single objects. Do NOT pass a pointer to an array to this function, as the destructor of the unique\_ptr will incorrectly call delete instead of delete[] on the pointer.

Referenced by [juce::AudioPluginFormatManager::addFormat()](classjuce_1_1AudioPluginFormatManager.html#ac2660c96fbab6402d6805ec9aaf12662), and [createPluginFilterOfType()](#ac826931c53a74ce18b7245f8f0968eb4).

## [◆](#a1bb1302312cd44949bdb77186fb12e55)operator==() [7/16]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::operator== | ( | const Type \* | *object1*, | |  |  | const [ReferenceCountedObjectPtr](classjuce_1_1ReferenceCountedObjectPtr.html)< Type > & | *object2* ) | | noexcept |

Compares two ReferenceCountedObjectPtrs.

## [◆](#a35bbd966d9c06b181d31780769553a33)operator!=() [7/16]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::operator!= | ( | const Type \* | *object1*, | |  |  | const [ReferenceCountedObjectPtr](classjuce_1_1ReferenceCountedObjectPtr.html)< Type > & | *object2* ) | | noexcept |

Compares two ReferenceCountedObjectPtrs.

## [◆](#a7bd4cc029187aaa569be47716e986f62)hasBitValueSet()

template<typename EnumType, std::enable\_if\_t< std::is\_enum\_v< EnumType >, int > = 0>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | bool juce::hasBitValueSet | ( | EnumType | *enumValue*, | |  |  | EnumType | *valueToLookFor* ) | | constexprnoexcept |

## [◆](#a194e6c400f585638a866d056970a8dfa)withBitValueSet()

template<typename EnumType, std::enable\_if\_t< std::is\_enum\_v< EnumType >, int > = 0>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | EnumType juce::withBitValueSet | ( | EnumType | *enumValue*, | |  |  | EnumType | *valueToAdd* ) | | constexprnoexcept |

## [◆](#a55f4dbbe4a459c608ca6ab0feb9c588f)withBitValueCleared()

template<typename EnumType, std::enable\_if\_t< std::is\_enum\_v< EnumType >, int > = 0>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | EnumType juce::withBitValueCleared | ( | EnumType | *enumValue*, | |  |  | EnumType | *valueToRemove* ) | | constexprnoexcept |

## [◆](#a8add8f19dbd5fd4d074f384b2f04785d)withMember()

template<typename Object, typename OtherObject, typename Member, typename Other>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | Object juce::withMember | ( | Object | *copy*, | |  |  | Member OtherObject::\* | *member*, | |  |  | Other && | *value* ) | | nodiscard |

Copies an object, sets one of the copy's members to the specified value, and then returns the copy.

Referenced by [juce::Tolerance< Type >::withAbsolute()](classjuce_1_1Tolerance.html#af3544be548e5f8784e71e4e5ffa397a2), [juce::WebBrowserComponent::Options::AppleWkWebView::withAllowAccessToEnclosingDirectory()](classjuce_1_1WebBrowserComponent_1_1Options_1_1AppleWkWebView.html#a143739535d86b6315176e45527355dc5), [juce::WebBrowserComponent::Options::withAppleWkWebViewOptions()](classjuce_1_1WebBrowserComponent_1_1Options.html#aefd86816e5aa4c39626d4aa3b0f43e91), [juce::FontOptions::withAscentOverride()](classjuce_1_1FontOptions.html#aefddd021d16579950101144426c8bb6f), [juce::MessageBoxOptions::withAssociatedComponent()](classjuce_1_1MessageBoxOptions.html#aeaccab62941d4266769ce1c96c8266e4), [juce::SpringEasingOptions::withAttenuation()](classjuce_1_1SpringEasingOptions.html#a0de40f808baa244592cac42a9a3ea0c5), [juce::AudioProcessorParameterWithIDAttributes::withAutomatable()](classjuce_1_1AudioProcessorParameterWithIDAttributes.html#a6c29e43329a1066679bfe51ca8ba743b), [juce::AudioProcessorValueTreeStateParameterAttributes::withAutomatable()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#a93c21fc80ff1bf079de4981a4cf3f427), [juce::RangedAudioParameterAttributes< Derived, Value >::withAutomatable()](classjuce_1_1RangedAudioParameterAttributes.html#a58e3603036615e731a17f26e83371f74), [juce::WebBrowserComponent::Options::withBackend()](classjuce_1_1WebBrowserComponent_1_1Options.html#a7ff1f7978d1cb8ad23b4fbec557d1d95), [juce::WebBrowserComponent::Options::WinWebView2::withBackgroundColour()](classjuce_1_1WebBrowserComponent_1_1Options_1_1WinWebView2.html#a2b9e940348d3f3f41eced805a7a445ca), [juce::AudioFormatWriterOptions::withBitsPerSample()](classjuce_1_1AudioFormatWriterOptions.html#a731cab02357210f2989cc9b6decce830), [juce::AudioProcessorValueTreeStateParameterAttributes::withBoolean()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#af755561a5bf67d7d48071530cf58b976), [juce::WebBrowserComponent::Options::WinWebView2::withBuiltInErrorPageDisabled()](classjuce_1_1WebBrowserComponent_1_1Options_1_1WinWebView2.html#a8e7b97a7f910e793ebebf59a1a725155), [juce::AudioProcessorParameterWithIDAttributes::withCategory()](classjuce_1_1AudioProcessorParameterWithIDAttributes.html#a03dc478dacda7e78a0d889477e875bac), [juce::AudioProcessorValueTreeStateParameterAttributes::withCategory()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#abc434be81e463c3a98321de07ed8e08b), [juce::RangedAudioParameterAttributes< Derived, Value >::withCategory()](classjuce_1_1RangedAudioParameterAttributes.html#a44fd226c404951e2bf5dfadace7eb544), [juce::midi\_ci::ChannelAddress::withChannel()](classjuce_1_1midi__ci_1_1ChannelAddress.html#ab0833f56fe41dab06223bb6f1833e058), [juce::AudioFormatWriterOptions::withChannelLayout()](classjuce_1_1AudioFormatWriterOptions.html#ab81d6cc37ee7f4781ecefd898661259f), [juce::FontOptions::withDescentOverride()](classjuce_1_1FontOptions.html#aa50bf25caa0d859fcd6d36f721206809), [juce::ThreadPoolOptions::withDesiredThreadPriority()](structjuce_1_1ThreadPoolOptions.html#a697c54bbb006db5f583160562530186c), [juce::midi\_ci::DeviceOptions::withDeviceInfo()](classjuce_1_1midi__ci_1_1DeviceOptions.html#a9971a3ef024908bf9bfcc642de612299), [juce::universal\_midi\_packets::Endpoint::withDeviceInfo()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a094517fe448e04254a72c38a16604a9e), [juce::universal\_midi\_packets::Block::withDirection()](classjuce_1_1universal__midi__packets_1_1Block.html#a7799fbf52d5c1b8961751c9b5fc327d0), [juce::WebBrowserComponent::Options::AppleWkWebView::withDisabledAcceptsFirstMouse()](classjuce_1_1WebBrowserComponent_1_1Options_1_1AppleWkWebView.html#a19c8d600d6bceeeceb5267acf86661d7), [juce::AudioProcessorValueTreeStateParameterAttributes::withDiscrete()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#a2bdc12393c497a99448da14531ebe185), [juce::WebBrowserComponent::Options::WinWebView2::withDLLLocation()](classjuce_1_1WebBrowserComponent_1_1Options_1_1WinWebView2.html#aac63351e19ca344562fed061d157535c), [juce::universal\_midi\_packets::Block::withEnabled()](classjuce_1_1universal__midi__packets_1_1Block.html#a3b0431d2f94fce78101b7993814aa57a), [juce::JSON::FormatOptions::withEncoding()](classjuce_1_1JSON_1_1FormatOptions.html#a0db61f39c3a1b8d86bb54696c77f455d), [juce::ToVarOptions::withExplicitVersion()](classjuce_1_1ToVarOptions.html#aa10ac58301b6fd099db6f62e36aa1515), [juce::SpringEasingOptions::withExtraAttenuationRange()](classjuce_1_1SpringEasingOptions.html#a46ac44ae35ec1ca8859bd9d34571452e), [juce::FontOptions::withFallbackEnabled()](classjuce_1_1FontOptions.html#acc1fa6d1ecef997511eedc9831a152d8), [juce::FontOptions::withFallbacks()](classjuce_1_1FontOptions.html#adc25816eaa7ff12b5498d9215bb1eee3), [juce::midi\_ci::DeviceOptions::withFeatures()](classjuce_1_1midi__ci_1_1DeviceOptions.html#a2b09bcf627b1234d7c67899a37213d25), [juce::universal\_midi\_packets::Block::withFirstGroup()](classjuce_1_1universal__midi__packets_1_1Block.html#a6bc5f6072d1a726379aa0af39ac44356), [juce::SpringEasingOptions::withFrequency()](classjuce_1_1SpringEasingOptions.html#abbba6dea29f450d3439056724c2d70d0), [juce::midi\_ci::DeviceOptions::withFunctionBlock()](classjuce_1_1midi__ci_1_1DeviceOptions.html#aabf46c2aa5a54bff8558bef31eda3886), [juce::midi\_ci::ChannelAddress::withGroup()](classjuce_1_1midi__ci_1_1ChannelAddress.html#a23e12155c8e611cd53cf427a6c0b5c58), [juce::universal\_midi\_packets::StaticDeviceInfo::withHasDestination()](classjuce_1_1universal__midi__packets_1_1StaticDeviceInfo.html#a553b1257397ede40bcbb7e2b2142eb35), [juce::universal\_midi\_packets::StaticDeviceInfo::withHasSource()](classjuce_1_1universal__midi__packets_1_1StaticDeviceInfo.html#a3c7203ad88dbb6b071147b10cc5b1bcd), [juce::FontOptions::withHorizontalScale()](classjuce_1_1FontOptions.html#a175ac02f69feb4c2cac3a0837c0dcfed), [juce::MessageBoxOptions::withIconType()](classjuce_1_1MessageBoxOptions.html#a9e37e0ff302b25a11aed803f1eee08de), [juce::MidiDeviceInfo::withIdentifier()](structjuce_1_1MidiDeviceInfo.html#a5e08bd4de1fc852d8db07a1b0a3c8953), [juce::JSON::FormatOptions::withIndentLevel()](classjuce_1_1JSON_1_1FormatOptions.html#ac2b6cbab1a8118527084d58a02b7f953), [juce::AudioProcessorParameterWithIDAttributes::withInverted()](classjuce_1_1AudioProcessorParameterWithIDAttributes.html#aa2ccaee8ac4b205c4440d52c74d76a56), [juce::AudioProcessorValueTreeStateParameterAttributes::withInverted()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#acb82b0b53d285f4534d1d04213f39de9), [juce::RangedAudioParameterAttributes< Derived, Value >::withInverted()](classjuce_1_1RangedAudioParameterAttributes.html#ae668761f48ae9f31a5a25e93a8d785b5), [juce::WebBrowserComponent::Options::withKeepPageLoadedWhenBrowserIsHidden()](classjuce_1_1WebBrowserComponent_1_1Options.html#a681edab3d7464ce6c501a08a89f20799), [juce::FontOptions::withKerningFactor()](classjuce_1_1FontOptions.html#a34d223ff718aa3437a1da508d0b2a756), [juce::AudioProcessorParameterWithIDAttributes::withLabel()](classjuce_1_1AudioProcessorParameterWithIDAttributes.html#a006ae4fe69647b66d8799ac2ab547975), [juce::AudioProcessorValueTreeStateParameterAttributes::withLabel()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#a1fabac04c00cd2f53803b9163064afa1), [juce::RangedAudioParameterAttributes< Derived, Value >::withLabel()](classjuce_1_1RangedAudioParameterAttributes.html#afce9041c04134b9d5036808108fc937b), [juce::GlyphArrangementOptions::withLineHeightMultiple()](classjuce_1_1GlyphArrangementOptions.html#a9e33f6dfe8c4fe0c6ed0b4a8a7823349), [juce::GlyphArrangementOptions::withLineSpacing()](classjuce_1_1GlyphArrangementOptions.html#a03386c83d2c2f422caef7a748d702dbf), [juce::universal\_midi\_packets::StaticDeviceInfo::withManufacturer()](classjuce_1_1universal__midi__packets_1_1StaticDeviceInfo.html#a6ba6533eef0665bfe5cdfb440e0fa904), [juce::JSON::FormatOptions::withMaxDecimalPlaces()](classjuce_1_1JSON_1_1FormatOptions.html#acfcd5c0ec0e2e1dc81896f8a0238d27b), [juce::Thread::RealtimeOptions::withMaximumProcessingTimeMs()](structjuce_1_1Thread_1_1RealtimeOptions.html#a3be02239da3932f6e4c46d187910e3b2), [juce::universal\_midi\_packets::Block::withMaxSysex8Streams()](classjuce_1_1universal__midi__packets_1_1Block.html#afae615505eef06528e216bc3a88a6727), [juce::midi\_ci::DeviceOptions::withMaxSysExSize()](classjuce_1_1midi__ci_1_1DeviceOptions.html#a299c7b18cf1a50bd3258bb88f78121f3), [juce::MessageBoxOptions::withMessage()](classjuce_1_1MessageBoxOptions.html#a6ac76a685c5a9867565bd120e7e37c94), [juce::AudioProcessorParameterWithIDAttributes::withMeta()](classjuce_1_1AudioProcessorParameterWithIDAttributes.html#a52661796bbd191a575615eff2e164179), [juce::AudioProcessorValueTreeStateParameterAttributes::withMeta()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#a6e59c86789f0fd9eef25a3c8afac86ad), [juce::RangedAudioParameterAttributes< Derived, Value >::withMeta()](classjuce_1_1RangedAudioParameterAttributes.html#a3a64f4896619e36e8d54b5e4c7ce62a7), [juce::AudioFormatWriterOptions::withMetadataValues()](classjuce_1_1AudioFormatWriterOptions.html#a9e261eeeeb0cf80d67aad9f773492453), [juce::FontOptions::withMetricsKind()](classjuce_1_1FontOptions.html#aeafcfa14589d0492088ec52000a2a9aa), [juce::universal\_midi\_packets::Block::withMIDI1ProxyKind()](classjuce_1_1universal__midi__packets_1_1Block.html#abb7a10fa65de53598fc69c8c430c6b79), [juce::universal\_midi\_packets::Endpoint::withMidi1Support()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a1adceb46a247327fe6de150773307e0b), [juce::universal\_midi\_packets::Endpoint::withMidi2Support()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#ae1baaf2fedf2cc9f993b00deab59b829), [juce::FontOptions::withName()](classjuce_1_1FontOptions.html#a010c459b44aa36216d06d60cd3b90ea7), [juce::MidiDeviceInfo::withName()](structjuce_1_1MidiDeviceInfo.html#adb8ca28950ae2c95820e4ebd254b0cca), [juce::universal\_midi\_packets::Block::withName()](classjuce_1_1universal__midi__packets_1_1Block.html#ac10fcd657f3727d805ff26974d238c08), [juce::universal\_midi\_packets::Endpoint::withName()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a6838d740b22f583f36d2cf6a2be20655), [juce::universal\_midi\_packets::StaticDeviceInfo::withName()](classjuce_1_1universal__midi__packets_1_1StaticDeviceInfo.html#a1c11e73defcd4715e55fac53a74db832), [juce::WebBrowserComponent::Options::withNativeIntegrationEnabled()](classjuce_1_1WebBrowserComponent_1_1Options.html#aca4457ff9a3ad7476340f5578595a0f3), [juce::ThreadPoolOptions::withNumberOfThreads()](structjuce_1_1ThreadPoolOptions.html#a421dca68201a06fac763021d0cfdb65c), [juce::AudioFormatWriterOptions::withNumChannels()](classjuce_1_1AudioFormatWriterOptions.html#aad1722e1d06478b4dab9690ff051c596), [juce::universal\_midi\_packets::Block::withNumGroups()](classjuce_1_1universal__midi__packets_1_1Block.html#aa2cd9e4c212728d865e2f1d1cabcae6e), [juce::midi\_ci::DeviceOptions::withOutputs()](classjuce_1_1midi__ci_1_1DeviceOptions.html#a7a61a79a29d2364efe43f8348d4c4428), [juce::MessageBoxOptions::withParentComponent()](classjuce_1_1MessageBoxOptions.html#af0141a02b4de4ce53cd96cea9e240d7f), [juce::Thread::RealtimeOptions::withPeriodMs()](structjuce_1_1Thread_1_1RealtimeOptions.html#a1311c36cc9513c40745e7a41048e523c), [juce::Thread::RealtimeOptions::withPriority()](structjuce_1_1Thread_1_1RealtimeOptions.html#abd485762b8d17e7bb52817df6f093f81), [juce::Thread::RealtimeOptions::withProcessingTimeMs()](structjuce_1_1Thread_1_1RealtimeOptions.html#aea03b27be6647d177441ab102562d7ab), [juce::universal\_midi\_packets::StaticDeviceInfo::withProduct()](classjuce_1_1universal__midi__packets_1_1StaticDeviceInfo.html#a007f16799ae559dfeee9d826e5889c48), [juce::midi\_ci::DeviceOptions::withProductInstanceId()](classjuce_1_1midi__ci_1_1DeviceOptions.html#a28b0198287c59e85102cebcac39be999), [juce::universal\_midi\_packets::Endpoint::withProductInstanceId()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a1bea2b0c3b43410b7425e710cd650e73), [juce::midi\_ci::DeviceOptions::withProfileDelegate()](classjuce_1_1midi__ci_1_1DeviceOptions.html#a2d248401ebc1403e22b439197d21dcd3), [juce::midi\_ci::DeviceOptions::withPropertyDelegate()](classjuce_1_1midi__ci_1_1DeviceOptions.html#a498fd82a4c8ff928d4e018b26d849138), [juce::universal\_midi\_packets::Endpoint::withProtocol()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a3e97abeb4b586fdf67d44fccedb64a26), [juce::AudioFormatWriterOptions::withQualityOptionIndex()](classjuce_1_1AudioFormatWriterOptions.html#a3bd5e8911d4bed3d07b898cea3e65797), [juce::SocketOptions::withReceiveBufferSize()](classjuce_1_1SocketOptions.html#a9555699962d586a9c180a489a8ad7c41), [juce::universal\_midi\_packets::Endpoint::withReceiveJREnabled()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#ab47f35b705a136d5fa7bd4bb6a474e11), [juce::universal\_midi\_packets::Endpoint::withReceiveJRSupport()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a49d8596ef4877849396f37163973d6bd), [juce::Tolerance< Type >::withRelative()](classjuce_1_1Tolerance.html#ad479213ba8ea553da96bb27043f5e8d3), [juce::WebBrowserComponent::Options::withResourceProvider()](classjuce_1_1WebBrowserComponent_1_1Options.html#a653f4d65546537564812d202106524ab), [juce::AudioFormatWriterOptions::withSampleFormat()](classjuce_1_1AudioFormatWriterOptions.html#a219477ed62c98f3974d1543683ef7e27), [juce::AudioFormatWriterOptions::withSampleRate()](classjuce_1_1AudioFormatWriterOptions.html#a11e2f310b9cc9b5ef3cd1dc0038accb3), [juce::SocketOptions::withSendBufferSize()](classjuce_1_1SocketOptions.html#a199a729cb17e8e3acc64e628740624b2), [juce::JSON::FormatOptions::withSpacing()](classjuce_1_1JSON_1_1FormatOptions.html#a7a42bf48ef16f7e007762a974a4c6556), [juce::universal\_midi\_packets::Endpoint::withStaticBlocks()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a3513ce1991acc1b7258cc46080bbbfb3), [juce::WebBrowserComponent::Options::WinWebView2::withStatusBarDisabled()](classjuce_1_1WebBrowserComponent_1_1Options_1_1WinWebView2.html#a42ac4aaedd4ebee94ec18e48b4734ab2), [juce::AudioProcessorValueTreeStateParameterAttributes::withStringFromValueFunction()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#abd547918da3f3828c4437f17508b9101), [juce::RangedAudioParameterAttributes< Derived, Value >::withStringFromValueFunction()](classjuce_1_1RangedAudioParameterAttributes.html#ab462df076941250788540563fdd15e94), [juce::FontOptions::withStyle()](classjuce_1_1FontOptions.html#a1253e329a65515bebcfafd2883e0b2ab), [juce::ThreadPoolOptions::withThreadName()](structjuce_1_1ThreadPoolOptions.html#a2685eebb2c7056f941c5133b8bd051d3), [juce::ThreadPoolOptions::withThreadStackSizeBytes()](structjuce_1_1ThreadPoolOptions.html#aff457c81eff170293278ca99a03bcbb6), [juce::MessageBoxOptions::withTitle()](classjuce_1_1MessageBoxOptions.html#a79fcf1e833597e0bf636d078ccf854ef), [juce::universal\_midi\_packets::Endpoint::withTransmitJREnabled()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a6ecbf6b511c926dd0a26ee39f2e53cc3), [juce::universal\_midi\_packets::Endpoint::withTransmitJRSupport()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a3ab6a0cacc8358d4afeca0746ab36a5f), [juce::universal\_midi\_packets::StaticDeviceInfo::withTransport()](classjuce_1_1universal__midi__packets_1_1StaticDeviceInfo.html#a3875df3947e90dbbc641df2314e10c17), [juce::FontOptions::withTypeface()](classjuce_1_1FontOptions.html#adafb2b7f93387c338b3ce27ed05fdb2a), [juce::universal\_midi\_packets::Block::withUiHint()](classjuce_1_1universal__midi__packets_1_1Block.html#ae53b09c985e9d9c3e814fe660eee24ae), [juce::universal\_midi\_packets::Endpoint::withUMPVersion()](classjuce_1_1universal__midi__packets_1_1Endpoint.html#a3389fcbad8b3938385754ef1415ca298), [juce::FontOptions::withUnderline()](classjuce_1_1FontOptions.html#a6ce9cd91d05f9cd42722768db8add745), [juce::WebBrowserComponent::Options::withUserAgent()](classjuce_1_1WebBrowserComponent_1_1Options.html#af4010640748b1956d8222264e993ee4a), [juce::WebBrowserComponent::Options::WinWebView2::withUserDataFolder()](classjuce_1_1WebBrowserComponent_1_1Options_1_1WinWebView2.html#a8ae2a9641359ab50b0370aa8faea2133), [juce::AudioProcessorValueTreeStateParameterAttributes::withValueFromStringFunction()](classjuce_1_1AudioProcessorValueTreeStateParameterAttributes.html#a9886f4717c829b48231702fc6f034090), [juce::RangedAudioParameterAttributes< Derived, Value >::withValueFromStringFunction()](classjuce_1_1RangedAudioParameterAttributes.html#a12105ce61d560048ed904686d80b6aa7), [juce::ToVarOptions::withVersionIncluded()](classjuce_1_1ToVarOptions.html#a9145d0dfb8a5f9b14886ee009e1f00f5), and [juce::WebBrowserComponent::Options::withWinWebView2Options()](classjuce_1_1WebBrowserComponent_1_1Options.html#a3c4b55ebb08a0e12ed5b6d4a3769c942).

## [◆](#a12bf86710d742e62065288d8ebd9c8f1)toFnPtr()

template<typename Functor>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | constexpr auto juce::toFnPtr | ( | Functor | *functor* | ) |  | | staticconstexpr |

Converts a captureless lambda to its equivalent function pointer type.

## [◆](#a4e99cf96b0499edd91437738e829ad92)ScopeGuard()

template<typename Fn>

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::ScopeGuard | ( | Fn |  | ) | -> ScopeGuard< Fn > |

## [◆](#ac9a20af8eded331eb1798f2e5474b8bc)named() [1/2]

template<typename T>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | auto juce::named | ( | std::string\_view | *c*, | |  |  | T & | *t* ) | | constexpr |

Produces a [Named](structjuce_1_1Named.html "Combines an object with a name.") instance that holds a mutable reference.

Referenced by [juce::universal\_midi\_packets::DeviceInfo::serialise()](structjuce_1_1universal__midi__packets_1_1DeviceInfo.html#affb32f93d7880689ac647103a0454464).

## [◆](#a99a28998dab74f66b95e725f35f91e15)named() [2/2]

template<typename T>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | auto juce::named | ( | std::string\_view | *c*, | |  |  | const T & | *t* ) | | constexpr |

Produces a [Named](structjuce_1_1Named.html "Combines an object with a name.") instance that holds an immutable reference.

## [◆](#aca8e40cd650fbc9585cb257428cde2d0)serialisationSize() [1/2]

template<typename T>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | auto juce::serialisationSize | ( | T & | *t* | ) | -> std::enable\_if\_t< std::is\_integral\_v< T >, [SerialisationSize](structjuce_1_1SerialisationSize.html)< T > > | | constexpr |

Produces a [SerialisationSize](structjuce_1_1SerialisationSize.html "Holds a reference to some kind of size value, used to indicate that an object being marshalled is of ...") instance that holds a mutable reference to a size value.

## [◆](#a11e1212fd1739c0f9b1bca275b823021)serialisationSize() [2/2]

template<typename T>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | auto juce::serialisationSize | ( | const T & | *t* | ) | -> std::enable\_if\_t< std::is\_integral\_v< T >, [SerialisationSize](structjuce_1_1SerialisationSize.html)< const T > > | | constexpr |

Produces a [SerialisationSize](structjuce_1_1SerialisationSize.html "Holds a reference to some kind of size value, used to indicate that an object being marshalled is of ...") instance that holds an immutable reference to a size value.

## [◆](#a5d468822adaff296036837624eb59fc8)operator<<() [2/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | const [MemoryOutputStream](classjuce_1_1MemoryOutputStream.html) & | *streamToRead* ) |

Copies all the data that has been written to a [MemoryOutputStream](classjuce_1_1MemoryOutputStream.html "Writes data to an internal memory buffer, which grows as required.") into another stream.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a0db0e2b753a790388827782da4c68422)operator<<() [3/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | int | *number* ) |

Writes a number to a stream as 8-bit characters in the default system encoding.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#abd48cf597296af4896c8db28228b3514)operator<<() [4/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | [int64](#a6afa306885ea6220ef17d2a02cfa7f0a) | *number* ) |

Writes a number to a stream as 8-bit characters in the default system encoding.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ae73c0bc4e4d2cb699d0c8cf2d960360b)operator<<() [5/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | double | *number* ) |

Writes a number to a stream as 8-bit characters in the default system encoding.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a6dbdfb5139a61581262462b2a0460070)operator<<() [6/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | char | *character* ) |

Writes a character to a stream.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a2c9af6f500cc2bf3bb35e291a77265ec)operator<<() [7/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | const char \* | *text* ) |

Writes a null-terminated text string to a stream.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#af23ee86be80521a967bb4da6ec0bb31b)operator<<() [8/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | const [MemoryBlock](classjuce_1_1MemoryBlock.html) & | *data* ) |

Writes a block of data from a [MemoryBlock](classjuce_1_1MemoryBlock.html "A class to hold a resizable block of raw data.") to a stream.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ada286abc698b6fdcd2f1f2bcf5706246)operator<<() [9/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | const [File](classjuce_1_1File.html) & | *fileToRead* ) |

Writes the contents of a file to a stream.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#afc105b476f16de8073a46cb862d74d59)operator<<() [10/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | [InputStream](classjuce_1_1InputStream.html) & | *streamToRead* ) |

Writes the complete contents of an input stream to an output stream.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a09a981b75c7ca1b7d6b436d90679c122)operator<<() [11/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | const [NewLine](classjuce_1_1NewLine.html) & | ) |

Writes a new-line to a stream.

You can use the predefined symbol 'newLine' to invoke this, e.g.

myOutputStream << "Hello World" << [newLine](#a1e521070d5f94acc557d17634fc2cabe) << [newLine](#a1e521070d5f94acc557d17634fc2cabe);

[juce::newLine](#a1e521070d5f94acc557d17634fc2cabe)

NewLine newLine

A predefined object representing a new-line, which can be written to a string or stream.

See also
:   [OutputStream::setNewLineString](classjuce_1_1OutputStream.html#a2e58482a8450357f5dea96d912877684 "Sets the string to write to the stream when a new line is written.")

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a97b2b763d68a551e4fa5c26682920e20)translate() [1/4]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) juce::translate | ( | const [String](classjuce_1_1String.html) & | *stringLiteral* | ) |  |

Uses the [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.") class to translate the given string literal.

See also
:   [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.")

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a5fe88cd746ea1e57122dcb3f64a31921)translate() [2/4]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) juce::translate | ( | const char \* | *stringLiteral* | ) |  |

Uses the [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.") class to translate the given string literal.

See also
:   [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.")

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a46517e436325fce241b044821dbd52bc)translate() [3/4]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) juce::translate | ( | [CharPointer\_UTF8](classjuce_1_1CharPointer__UTF8.html) | *stringLiteral* | ) |  |

Uses the [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.") class to translate the given string literal.

See also
:   [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.")

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#ae08d5cd988edb49dcd78f0fc2076b568)translate() [4/4]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) juce::translate | ( | const [String](classjuce_1_1String.html) & | *stringLiteral*, |
|  |  | const [String](classjuce_1_1String.html) & | *resultIfNotFound* ) |

Uses the [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.") class to translate the given string literal.

See also
:   [LocalisedStrings](classjuce_1_1LocalisedStrings.html "Used to convert strings to localised foreign-language versions.")

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#ab79103697d4a4d1dafe420eff727346f)operator<<() [12/33]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) & juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, | |  |  | const [NewLine](classjuce_1_1NewLine.html) & | ) | | inline |

Writes a new-line sequence to a string.

You can use the predefined object 'newLine' to invoke this, e.g.

myString << "Hello World" << [newLine](#a1e521070d5f94acc557d17634fc2cabe) << [newLine](#a1e521070d5f94acc557d17634fc2cabe);

References [juce::NewLine::getDefault()](classjuce_1_1NewLine.html#a95cc1dec10bb23b7a6b22b2b00f0e0bf).

## [◆](#aefe8ccb7cb54abab7c0827a2fc4aa4e1)operator+=()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) & juce::operator+= | ( | [String](classjuce_1_1String.html) & | *s*, | |  |  | const [NewLine](classjuce_1_1NewLine.html) & | ) | | inline |

References [juce::NewLine::getDefault()](classjuce_1_1NewLine.html#a95cc1dec10bb23b7a6b22b2b00f0e0bf).

## [◆](#ac679070c4894a0aa10c5ff5a997b8a15)operator+() [1/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | const [NewLine](classjuce_1_1NewLine.html) & | , | |  |  | const [NewLine](classjuce_1_1NewLine.html) & | ) | | inline |

References [juce::NewLine::getDefault()](classjuce_1_1NewLine.html#a95cc1dec10bb23b7a6b22b2b00f0e0bf).

## [◆](#aaad4dbe4f98796821e7f74514ca2e94c)operator+() [2/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | [String](classjuce_1_1String.html) | *s*, | |  |  | const [NewLine](classjuce_1_1NewLine.html) & | ) | | inline |

References [juce::NewLine::getDefault()](classjuce_1_1NewLine.html#a95cc1dec10bb23b7a6b22b2b00f0e0bf).

## [◆](#a55b054ac92cf81409f24faf35eb8881e)operator+() [3/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | const [NewLine](classjuce_1_1NewLine.html) & | , | |  |  | [String](classjuce_1_1String.html) | *s* ) | | inline |

References [juce::NewLine::getDefault()](classjuce_1_1NewLine.html#a95cc1dec10bb23b7a6b22b2b00f0e0bf).

## [◆](#a9120761182f865484404fd7e67257a97)operator+() [4/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | const [NewLine](classjuce_1_1NewLine.html) & | , | |  |  | const char \* | *s* ) | | inline |

References [juce::NewLine::getDefault()](classjuce_1_1NewLine.html#a95cc1dec10bb23b7a6b22b2b00f0e0bf).

## [◆](#a6ade05fc7acba309160200210ebc38d7)operator+() [5/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | const char \* | *s*, | |  |  | const [NewLine](classjuce_1_1NewLine.html) & | ) | | inline |

References [juce::NewLine::getDefault()](classjuce_1_1NewLine.html#a95cc1dec10bb23b7a6b22b2b00f0e0bf).

## [◆](#a693ce57b5b48d3e5bed16c9a0c455ab5)operator+() [6/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | const char \* | *string1*, |
|  |  | const [String](classjuce_1_1String.html) & | *string2* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a60de4ca35c333b9234ad5963caeacb15)operator+() [7/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | const wchar\_t \* | *string1*, |
|  |  | const [String](classjuce_1_1String.html) & | *string2* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a4b9d1bf3633958dfb1ce9897da0bae6d)operator+() [8/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | char | *string1*, |
|  |  | const [String](classjuce_1_1String.html) & | *string2* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a1f87cb342e7862e860c66b9646d33fd6)operator+() [9/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | wchar\_t | *string1*, |
|  |  | const [String](classjuce_1_1String.html) & | *string2* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a5dda3c9fdab2593252a365c7532c2d2b)operator+() [10/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | [String](classjuce_1_1String.html) | *string1*, |
|  |  | const [String](classjuce_1_1String.html) & | *string2* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aabbdc34c40fa783d545299e312db6444)operator+() [11/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | [String](classjuce_1_1String.html) | *string1*, |
|  |  | const char \* | *string2* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a3492bbd45dfdce08e13a68621fdc66ee)operator+() [12/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | [String](classjuce_1_1String.html) | *string1*, |
|  |  | const wchar\_t \* | *string2* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aa5a0271a0ad019651cf92c30b03f5c88)operator+() [13/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | [String](classjuce_1_1String.html) | *string1*, |
|  |  | const std::string & | *string2* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a1d5387f9690299bbe41901d380c9319f)operator+() [14/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | [String](classjuce_1_1String.html) | *string1*, |
|  |  | char | *characterToAppend* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aa50a909572f40aa1704ffdeefc411b65)operator+() [15/22]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | [String](classjuce_1_1String.html) | *string1*, |
|  |  | wchar\_t | *characterToAppend* ) |

Concatenates two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ab732ef32f5380bb6f71b50f0f54cab04)operator<<() [13/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | char | *characterToAppend* ) |

Appends a character at the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a59396ef65f911242c2d453e0a01b94a5)operator<<() [14/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | wchar\_t | *characterToAppend* ) |

Appends a character at the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#af5f659b6f3df3f728118998578b9ef0d)operator<<() [15/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | const char \* | *string2* ) |

Appends a string to the end of the first one.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a22b968e752dc2bce433b2e7fd29f4831)operator<<() [16/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | const wchar\_t \* | *string2* ) |

Appends a string to the end of the first one.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a1de9cd5b43eb8ec14c09d90a80b42ffa)operator<<() [17/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | const [String](classjuce_1_1String.html) & | *string2* ) |

Appends a string to the end of the first one.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aa72b94fadd57a1f182838a9ad2f9b911)operator<<() [18/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | [StringRef](classjuce_1_1StringRef.html) | *string2* ) |

Appends a string to the end of the first one.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ab5f20669c26824fcf47f371ee4b5608f)operator<<() [19/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | const std::string & | *string2* ) |

Appends a string to the end of the first one.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a31dd3a0a1f5cb67345b54a9662a68f9a)operator<<() [20/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | [uint8](#ae9bc0769033f3a8baf7195c633eb2789) | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a37a4b23de9caef4832b546cacc417bb6)operator<<() [21/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | short | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a0998ecaeb739c3de04da82eedac5a7d5)operator<<() [22/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | int | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a45f5e9deeb5698e74d68622bb1694a61)operator<<() [23/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | long | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aea89da26999abf19120c24ad473047e4)operator<<() [24/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | unsigned long | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aa2626f92d03814317e1a652f265bfefc)operator<<() [25/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | [int64](#a6afa306885ea6220ef17d2a02cfa7f0a) | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a9851983724ff16f06f13f773996aea6d)operator<<() [26/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | [uint64](#a2a831a96019763c93ef9acd9b7d5e975) | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a8bfacd33051485bd3c97847aa6b548f3)operator<<() [27/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | float | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ac2e8862ba6c574ad1cd795b8f031ff7d)operator<<() [28/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [String](classjuce_1_1String.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [String](classjuce_1_1String.html) & | *string1*, |
|  |  | double | *number* ) |

Appends a decimal number to the end of a string.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ad1341b8f4054a1bfae16927f1739976d)operator==() [8/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator== | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | const [String](classjuce_1_1String.html) & | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a6cb464853bb21e94a4eac7d6f7bd1338)operator==() [9/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator== | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | const char \* | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a1c0311273a940894b5220f84ef6aa294)operator==() [10/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator== | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | const wchar\_t \* | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a5b9c642e7640cb695ffd6a1714602d3f)operator==() [11/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator== | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [CharPointer\_UTF8](classjuce_1_1CharPointer__UTF8.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a8bb58f14722dba1042e5b359c895a970)operator==() [12/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator== | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [CharPointer\_UTF16](classjuce_1_1CharPointer__UTF16.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ac547fe19b2903aef91b841318b71f018)operator==() [13/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator== | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [CharPointer\_UTF32](classjuce_1_1CharPointer__UTF32.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a6de607e3c400c5ff961ca8aa47f1b644)operator!=() [8/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator!= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | const [String](classjuce_1_1String.html) & | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a9359c791f86af78f6aec3f59fe302100)operator!=() [9/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator!= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | const char \* | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a3202120ab24e58c7a8b55f860c0e0661)operator!=() [10/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator!= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | const wchar\_t \* | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a778495114c79d214eb9e2781805dee67)operator!=() [11/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator!= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [CharPointer\_UTF8](classjuce_1_1CharPointer__UTF8.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a10f126abceb06dc94cdd184fddee45e1)operator!=() [12/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator!= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [CharPointer\_UTF16](classjuce_1_1CharPointer__UTF16.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aa17c4f149b9c8fe48d2ccd96d1b4590c)operator!=() [13/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator!= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [CharPointer\_UTF32](classjuce_1_1CharPointer__UTF32.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a158561f9ae3601a004fc774a1a441eb6)operator<<() [29/33]

template<class traits>

|  |  |  |  |
| --- | --- | --- | --- |
| std::basic\_ostream< char, traits > &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | std::basic\_ostream< char, traits > & | *stream*, |
|  |  | const [String](classjuce_1_1String.html) & | *stringToWrite* ) |

This operator allows you to write a juce [String](classjuce_1_1String.html "The JUCE String class!") directly to std output streams.

This is handy for writing strings to std::cout, std::cerr, etc.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58), and [juce::String::toRawUTF8()](classjuce_1_1String.html#a276c7c57f1d1a2fc76a8b47aed0823e7).

## [◆](#ae3f7428e837901a3a6930f367408a601)operator<<() [30/33]

template<class traits>

|  |  |  |  |
| --- | --- | --- | --- |
| std::basic\_ostream< wchar\_t, traits > &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | std::basic\_ostream< wchar\_t, traits > & | *stream*, |
|  |  | const [String](classjuce_1_1String.html) & | *stringToWrite* ) |

This operator allows you to write a juce [String](classjuce_1_1String.html "The JUCE String class!") directly to std output streams.

This is handy for writing strings to std::wcout, std::wcerr, etc.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58), and [juce::String::toWideCharPointer()](classjuce_1_1String.html#a9ea0b29bd5ad162c3259d43c8f7a491c).

## [◆](#ab8fe7921b0d87c4e1212258284672858)operator<<() [31/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | const [String](classjuce_1_1String.html) & | *stringToWrite* ) |

Writes a string to an [OutputStream](classjuce_1_1OutputStream.html "The base class for streams that write data to some kind of destination.") as UTF8.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a5f3d33de19e61787189b0db7e7fd0de5)operator<<() [32/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | *stream*, |
|  |  | [StringRef](classjuce_1_1StringRef.html) | *stringToWrite* ) |

Writes a string to an [OutputStream](classjuce_1_1OutputStream.html "The base class for streams that write data to some kind of destination.") as UTF8.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a250f88483f9b95ad8b13a7e68c6203b5)operator==() [14/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator== | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ad0673d53b1d8a446b454ef0f9cfdc69c)operator!=() [14/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator!= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ad266b7ee7bdd7d00f8382752fe6a567a)operator<() [2/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator< | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a984db7a7a33151175ef02b5c703fbe35)operator<=() [2/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a9e34ca9d9bea2f23627f433f90330cd9)operator>() [2/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator> | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ab4f93b239046b29da094eb2d3cb624a1)operator>=() [2/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator>= | ( | const [String](classjuce_1_1String.html) & | *string1*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *string2* ) | | noexcept |

Case-sensitive comparison of two strings.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a3b582865a8e5e5d2416300bde6c9ffca)operator+() [16/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | [String](classjuce_1_1String.html) | *s1*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *s2* ) | | inline |

References [juce::StringRef::text](classjuce_1_1StringRef.html#abc6033d44d6ed1e925916dbe5fa02e14).

## [◆](#a53ffddb02ab80ec7a3c0133a86579914)operator+() [17/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | [StringRef](classjuce_1_1StringRef.html) | *s1*, | |  |  | const [String](classjuce_1_1String.html) & | *s2* ) | | inline |

References [juce::StringRef::text](classjuce_1_1StringRef.html#abc6033d44d6ed1e925916dbe5fa02e14).

## [◆](#a6f644b835cf235ad2fbd2386253fee1e)operator+() [18/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | const char \* | *s1*, | |  |  | [StringRef](classjuce_1_1StringRef.html) | *s2* ) | | inline |

References [juce::StringRef::text](classjuce_1_1StringRef.html#abc6033d44d6ed1e925916dbe5fa02e14).

## [◆](#a2280aaed7f1d5b2855709e74f6db80aa)operator+() [19/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [String](classjuce_1_1String.html) juce::operator+ | ( | [StringRef](classjuce_1_1StringRef.html) | *s1*, | |  |  | const char \* | *s2* ) | | inline |

References [juce::StringRef::text](classjuce_1_1StringRef.html#abc6033d44d6ed1e925916dbe5fa02e14).

## [◆](#ad36cfec9531da848354ad516590492ac)operator==() [15/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator== | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *t1*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *t2* ) | | noexcept |

Compares two RelativeTimes.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aca78625d2922457d73a4448c44035f92)operator!=() [15/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator!= | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *t1*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *t2* ) | | noexcept |

Compares two RelativeTimes.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ae8e5d29e823fbb9871432cc34b88b218)operator>() [3/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator> | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *t1*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *t2* ) | | noexcept |

Compares two RelativeTimes.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a67799fa9a8d307faa7e58ad9d802fdaf)operator<() [3/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator< | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *t1*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *t2* ) | | noexcept |

Compares two RelativeTimes.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a203b595a9020a28c33e44be332274096)operator>=() [3/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator>= | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *t1*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *t2* ) | | noexcept |

Compares two RelativeTimes.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a54aa8688c7967868303570a16ee635e5)operator<=() [3/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<= | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *t1*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *t2* ) | | noexcept |

Compares two RelativeTimes.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a967d179c33bb98ac3643fbc419061b23)operator+() [20/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [RelativeTime](classjuce_1_1RelativeTime.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator+ | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *t1*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *t2* ) | | noexcept |

Adds two RelativeTimes together.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aea4bee6df547aeae9ae0c0955d8472d9)operator-() [1/3]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [RelativeTime](classjuce_1_1RelativeTime.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator- | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *t1*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *t2* ) | | noexcept |

Subtracts two RelativeTimes.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ae8b504d057b29c60e77ba3a84872dbef)operator+() [21/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [Time](classjuce_1_1Time.html) juce::operator+ | ( | [Time](classjuce_1_1Time.html) | *time*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *delta* ) | | noexcept |

Adds a [RelativeTime](classjuce_1_1RelativeTime.html "A relative measure of time.") to a [Time](classjuce_1_1Time.html "Holds an absolute date and time.").

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a648859a74925a128199c4e40792d8810)operator+() [22/22]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [Time](classjuce_1_1Time.html) juce::operator+ | ( | [RelativeTime](classjuce_1_1RelativeTime.html) | *delta*, | |  |  | [Time](classjuce_1_1Time.html) | *time* ) | | noexcept |

Adds a [RelativeTime](classjuce_1_1RelativeTime.html "A relative measure of time.") to a [Time](classjuce_1_1Time.html "Holds an absolute date and time.").

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a8f9d08c0a809984d0df2077ae0fb8d33)operator-() [2/3]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [Time](classjuce_1_1Time.html) juce::operator- | ( | [Time](classjuce_1_1Time.html) | *time*, | |  |  | [RelativeTime](classjuce_1_1RelativeTime.html) | *delta* ) | | noexcept |

Subtracts a [RelativeTime](classjuce_1_1RelativeTime.html "A relative measure of time.") from a [Time](classjuce_1_1Time.html "Holds an absolute date and time.").

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#ab7574a6c03e438aa9fe71f4d8c299072)operator-() [3/3]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) [RelativeTime](classjuce_1_1RelativeTime.html) juce::operator- | ( | [Time](classjuce_1_1Time.html) | *time1*, | |  |  | [Time](classjuce_1_1Time.html) | *time2* ) | | noexcept |

Returns the relative time difference between two times.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#af03374b1b59e4e2afc6d2b24bf349289)operator==() [16/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator== | ( | [Time](classjuce_1_1Time.html) | *time1*, | |  |  | [Time](classjuce_1_1Time.html) | *time2* ) | | noexcept |

Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#ae44d05fc95206454ee481c03455d2917)operator!=() [16/16]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator!= | ( | [Time](classjuce_1_1Time.html) | *time1*, | |  |  | [Time](classjuce_1_1Time.html) | *time2* ) | | noexcept |

Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#ac1df937f7964338030ffe0e94fb91008)operator<() [4/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator< | ( | [Time](classjuce_1_1Time.html) | *time1*, | |  |  | [Time](classjuce_1_1Time.html) | *time2* ) | | noexcept |

Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a561259a28bcda81a9d3438ed23da2a3e)operator<=() [4/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator<= | ( | [Time](classjuce_1_1Time.html) | *time1*, | |  |  | [Time](classjuce_1_1Time.html) | *time2* ) | | noexcept |

Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a02169c359e5baa4e4f795fbedc72ffb5)operator>() [4/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator> | ( | [Time](classjuce_1_1Time.html) | *time1*, | |  |  | [Time](classjuce_1_1Time.html) | *time2* ) | | noexcept |

Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#ab6708a3db7eecff27ac5ffd603aba19a)operator>=() [4/4]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) bool juce::operator>= | ( | [Time](classjuce_1_1Time.html) | *time1*, | |  |  | [Time](classjuce_1_1Time.html) | *time2* ) | | noexcept |

Compares two [Time](classjuce_1_1Time.html "Holds an absolute date and time.") objects.

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb).

## [◆](#a82892a02eb9a14f94343ca04127dd15a)parseXML() [1/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > juce::parseXML | ( | const [String](classjuce_1_1String.html) & | *textToParse* | ) |  |

Attempts to parse some XML text, returning a new [XmlElement](classjuce_1_1XmlElement.html "Used to build a tree of elements representing an XML document.") if it was valid.

If the parse fails, this will return a nullptr - if you need more information about errors or more parsing options, see the [XmlDocument](classjuce_1_1XmlDocument.html "Parses a text-based XML document and creates an XmlElement object from it.") class instead.

See also
:   [XmlDocument](classjuce_1_1XmlDocument.html "Parses a text-based XML document and creates an XmlElement object from it."), [parseXMLIfTagMatches](#a48abcf0c2a1a15bfc54c2aeb17008a5c "Does an inexpensive check to see whether the top-level element has the given tag name,...")

References [parseXML()](#a82892a02eb9a14f94343ca04127dd15a).

Referenced by [parseXML()](#a4be908974e233739c77a3344e1b739b6), and [parseXML()](#a82892a02eb9a14f94343ca04127dd15a).

## [◆](#a4be908974e233739c77a3344e1b739b6)parseXML() [2/2]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > juce::parseXML | ( | const [File](classjuce_1_1File.html) & | *fileToParse* | ) |  |

Attempts to parse some XML text, returning a new [XmlElement](classjuce_1_1XmlElement.html "Used to build a tree of elements representing an XML document.") if it was valid.

If the parse fails, this will return a nullptr - if you need more information about errors or more parsing options, see the [XmlDocument](classjuce_1_1XmlDocument.html "Parses a text-based XML document and creates an XmlElement object from it.") class instead.

See also
:   [XmlDocument](classjuce_1_1XmlDocument.html "Parses a text-based XML document and creates an XmlElement object from it."), [parseXMLIfTagMatches](#a48abcf0c2a1a15bfc54c2aeb17008a5c "Does an inexpensive check to see whether the top-level element has the given tag name,...")

References [parseXML()](#a82892a02eb9a14f94343ca04127dd15a).

## [◆](#a48abcf0c2a1a15bfc54c2aeb17008a5c)parseXMLIfTagMatches() [1/2]

|  |  |  |  |
| --- | --- | --- | --- |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > juce::parseXMLIfTagMatches | ( | const [String](classjuce_1_1String.html) & | *textToParse*, |
|  |  | [StringRef](classjuce_1_1StringRef.html) | *requiredTag* ) |

Does an inexpensive check to see whether the top-level element has the given tag name, and if that's true, does a full parse and returns the result.

If the outer tag doesn't match, or the XML has errors, this will return nullptr;

See also
:   [parseXML](#a82892a02eb9a14f94343ca04127dd15a "Attempts to parse some XML text, returning a new XmlElement if it was valid.")

References [parseXMLIfTagMatches()](#a48abcf0c2a1a15bfc54c2aeb17008a5c).

Referenced by [parseXMLIfTagMatches()](#aa0a4f86e14299e6215bee1d2e8e3b747), and [parseXMLIfTagMatches()](#a48abcf0c2a1a15bfc54c2aeb17008a5c).

## [◆](#aa0a4f86e14299e6215bee1d2e8e3b747)parseXMLIfTagMatches() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| std::unique\_ptr< [XmlElement](classjuce_1_1XmlElement.html) > juce::parseXMLIfTagMatches | ( | const [File](classjuce_1_1File.html) & | *fileToParse*, |
|  |  | [StringRef](classjuce_1_1StringRef.html) | *requiredTag* ) |

Does an inexpensive check to see whether the top-level element has the given tag name, and if that's true, does a full parse and returns the result.

If the outer tag doesn't match, or the XML has errors, this will return nullptr;

See also
:   [parseXML](#a82892a02eb9a14f94343ca04127dd15a "Attempts to parse some XML text, returning a new XmlElement if it was valid.")

References [parseXMLIfTagMatches()](#a48abcf0c2a1a15bfc54c2aeb17008a5c).

## [◆](#adbbf2f456669ab281ae391f5885a3574)operator<<() [33/33]

|  |  |  |  |
| --- | --- | --- | --- |
| [OutputStream](classjuce_1_1OutputStream.html) &[JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::operator<< | ( | [OutputStream](classjuce_1_1OutputStream.html) & | , |
|  |  | const [Value](classjuce_1_1Value.html) & | ) |

Writes a [Value](classjuce_1_1Value.html "Represents a shared variant value.") to an [OutputStream](classjuce_1_1OutputStream.html "The base class for streams that write data to some kind of destination.") as a UTF8 string.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#afbf068935458f1ec010ed77373bdef7b)jmin() [4/4]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > [JUCE\_VECTOR\_CALLTYPE](juce__dsp_8h.html#a42cc6e3db83b3e5c1af99584468727c8) juce::jmin | ( | [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > | *a*, | |  |  | [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > | *b* ) | | inline |

References [JUCE\_VECTOR\_CALLTYPE](juce__dsp_8h.html#a42cc6e3db83b3e5c1af99584468727c8), and [juce::dsp::SIMDRegister< Type >::min()](structjuce_1_1dsp_1_1SIMDRegister.html#a87e7a6a0a7d6b8df4a991672b8317344).

## [◆](#ac39f6439256df02d5446f44898883f23)jmax() [4/4]

template<typename Type>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > [JUCE\_VECTOR\_CALLTYPE](juce__dsp_8h.html#a42cc6e3db83b3e5c1af99584468727c8) juce::jmax | ( | [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > | *a*, | |  |  | [dsp::SIMDRegister](structjuce_1_1dsp_1_1SIMDRegister.html)< Type > | *b* ) | | inline |

References [JUCE\_VECTOR\_CALLTYPE](juce__dsp_8h.html#a42cc6e3db83b3e5c1af99584468727c8), and [juce::dsp::SIMDRegister< Type >::max()](structjuce_1_1dsp_1_1SIMDRegister.html#a2d7ccc1bd488df9ad12c148eee488096).

## [◆](#abac2a739209bc13fa62d36ce7046296b)initialiseJuce\_GUI()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::initialiseJuce\_GUI | ( |  | ) |  |

Initialises JUCE's GUI classes.

If you're embedding JUCE into an application that uses its own event-loop rather than using the START\_JUCE\_APPLICATION macro, call this function before making any JUCE calls, to make sure things are initialised correctly.

Note that if you're creating a JUCE DLL for Windows, you may also need to call the [Process::setCurrentModuleInstanceHandle()](classjuce_1_1Process.html#acb109b6a4edcc793274c56838cddc465 "WINDOWS ONLY - Sets a new module handle to be used by the library.") method.

See also
:   [shutdownJuce\_GUI()](#ab0d9abe3f0cc7996a55f23a582118269 "Clears up any static data being used by JUCE's GUI classes.")

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ab0d9abe3f0cc7996a55f23a582118269)shutdownJuce\_GUI()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb) void [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::shutdownJuce\_GUI | ( |  | ) |  |

Clears up any static data being used by JUCE's GUI classes.

If you're embedding JUCE into an application that uses its own event-loop rather than using the START\_JUCE\_APPLICATION macro, call this function in your shutdown code to clean up any JUCE objects that might be lying around.

See also
:   [initialiseJuce\_GUI()](#abac2a739209bc13fa62d36ce7046296b "Initialises JUCE's GUI classes.")

References [JUCE\_API](juce__StandardHeader_8h.html#a65961b3bfbda0ffb83750d914cee38fb), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aca2bc20510f150955470ee132a2a1155)maskPixelComponents()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [uint32](#a49503ea465acbe79f78e29642fdee050) juce::maskPixelComponents | ( | [uint32](#a49503ea465acbe79f78e29642fdee050) | *x* | ) |  | | inlinenoexcept |

References [x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e).

Referenced by [juce::PixelARGB::blend()](classjuce_1_1PixelARGB.html#a6cc6e5be5793f9c402fc002c16a5ba1c), [juce::PixelARGB::blend()](classjuce_1_1PixelARGB.html#ac7cf7b65eaea8e7cb08c1017b5f23871), [juce::PixelRGB::blend()](classjuce_1_1PixelRGB.html#a8ff598e24a051e75615198d3543b58ff), [juce::PixelRGB::blend()](classjuce_1_1PixelRGB.html#a6d50fd05e1cefab85d42cd3dd4b04974), and [clampPixelComponents()](#a6b867f857c1156bd19e3dca69c694827).

## [◆](#a6b867f857c1156bd19e3dca69c694827)clampPixelComponents()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [uint32](#a49503ea465acbe79f78e29642fdee050) juce::clampPixelComponents | ( | [uint32](#a49503ea465acbe79f78e29642fdee050) | *x* | ) |  | | inlinenoexcept |

References [maskPixelComponents()](#aca2bc20510f150955470ee132a2a1155), and [x](juce__UnityPluginInterface_8h.html#ad0da36b2558901e21e7a30f6c227a45e).

Referenced by [juce::PixelARGB::blend()](classjuce_1_1PixelARGB.html#a6cc6e5be5793f9c402fc002c16a5ba1c), [juce::PixelARGB::blend()](classjuce_1_1PixelARGB.html#ac7cf7b65eaea8e7cb08c1017b5f23871), [juce::PixelRGB::blend()](classjuce_1_1PixelRGB.html#a8ff598e24a051e75615198d3543b58ff), and [juce::PixelRGB::blend()](classjuce_1_1PixelRGB.html#a6d50fd05e1cefab85d42cd3dd4b04974).

## [◆](#a696da8e81a88b120c07e357d2af57dc5)operator\*() [2/2]

template<typename ValueType>

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [Point](classjuce_1_1Point.html)< ValueType > juce::operator\* | ( | ValueType | *value*, | |  |  | [Point](classjuce_1_1Point.html)< ValueType > | *p* ) | | noexcept |

Multiplies the point's coordinates by a scalar value.

## [◆](#acc5259ea9ba7f803ba13053a5477d966)createSnapshotOfNativeWindow()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| [Image](classjuce_1_1Image.html) juce::createSnapshotOfNativeWindow | ( | void \* | *nativeWindowHandle* | ) |  |

## [◆](#abeec51cf42e0d9fb19412184363cd4b7)operator""\_px() [1/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [Grid::Px](structjuce_1_1Grid_1_1Px.html) juce::operator""\_px | ( | long double | *px* | ) |  | | constexpr |

## [◆](#a31a3bfa34b26cd3eedb2c374e113dca3)operator""\_px() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [Grid::Px](structjuce_1_1Grid_1_1Px.html) juce::operator""\_px | ( | unsigned long long | *px* | ) |  | | constexpr |

## [◆](#a2675a9f9602d55e899191134e6f91e7c)operator""\_fr()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [Grid::Fr](structjuce_1_1Grid_1_1Fr.html) juce::operator""\_fr | ( | unsigned long long | *fr* | ) |  | | constexpr |

## [◆](#ad535703752ea2699450fec1a2628cc61)juce\_handleXEmbedEvent()

|  |  |  |  |
| --- | --- | --- | --- |
| bool juce::juce\_handleXEmbedEvent | ( | [ComponentPeer](classjuce_1_1ComponentPeer.html) \* | , |
|  |  | void \* | ) |

## [◆](#a72b68ae7aeb48653ca024ff8af4cbdca)juce\_getCurrentFocusWindow()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| unsigned long juce::juce\_getCurrentFocusWindow | ( | [ComponentPeer](classjuce_1_1ComponentPeer.html) \* |  | ) |  |

## [◆](#a2f83f8aa874b41e3bf7cdd9d3d60bf17)createOpenGLGraphicsContext() [1/3]

|  |  |  |  |
| --- | --- | --- | --- |
| std::unique\_ptr< [LowLevelGraphicsContext](classjuce_1_1LowLevelGraphicsContext.html) > juce::createOpenGLGraphicsContext | ( | [OpenGLContext](classjuce_1_1OpenGLContext.html) & | , |
|  |  | int | *width*, |
|  |  | int | *height* ) |

Creates a graphics context object that will render into the given OpenGL target.

## [◆](#aae10dda0d7d7579aef08f3f3a9294bdb)createOpenGLGraphicsContext() [2/3]

|  |  |  |  |
| --- | --- | --- | --- |
| std::unique\_ptr< [LowLevelGraphicsContext](classjuce_1_1LowLevelGraphicsContext.html) > juce::createOpenGLGraphicsContext | ( | [OpenGLContext](classjuce_1_1OpenGLContext.html) & | , |
|  |  | [OpenGLFrameBuffer](classjuce_1_1OpenGLFrameBuffer.html) & | ) |

Creates a graphics context object that will render into the given OpenGL framebuffer.

## [◆](#a5dce4fa65ec0c5c4fad26b3151321634)createOpenGLGraphicsContext() [3/3]

|  |  |  |  |
| --- | --- | --- | --- |
| std::unique\_ptr< [LowLevelGraphicsContext](classjuce_1_1LowLevelGraphicsContext.html) > juce::createOpenGLGraphicsContext | ( | [OpenGLContext](classjuce_1_1OpenGLContext.html) & | , |
|  |  | unsigned int | *frameBufferID*, |
|  |  | int | *width*, |
|  |  | int | *height* ) |

Creates a graphics context object that will render into the given OpenGL framebuffer, with the given size.

## Variable Documentation

## [◆](#aebb887cc284a1bc40eefa575829e55f5)nullopt

|  |  |  |
| --- | --- | --- |
| |  | | --- | | auto juce::nullopt = std::nullopt | | constexpr |

Referenced by [juce::midi\_ci::PropertyExchangeResult::PropertyExchangeResult()](classjuce_1_1midi__ci_1_1PropertyExchangeResult.html#a3ece56341725dcdc62052406aebe63da).

## [◆](#a20b0a0e3a9eba45b391953ac4ee01038)dynamicExtent

|  |  |  |
| --- | --- | --- |
| |  | | --- | | auto juce::dynamicExtent = std::numeric\_limits<size\_t>::max() | | inlineconstexpr |

## [◆](#a1e521070d5f94acc557d17634fc2cabe)newLine

|  |  |  |
| --- | --- | --- |
| |  | | --- | | [NewLine](classjuce_1_1NewLine.html) juce::newLine | | extern |

A predefined object representing a new-line, which can be written to a string or stream.

To write a new-line to a stream, you can use the predefined 'newLine' variable like this:

myOutputStream << "Hello World" << [newLine](#a1e521070d5f94acc557d17634fc2cabe) << [newLine](#a1e521070d5f94acc557d17634fc2cabe);

Referenced by [juce::CppTokeniserFunctions::writeEscapeChars()](structjuce_1_1CppTokeniserFunctions.html#a5a32498db213a68ccf615e87e0c857ab).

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