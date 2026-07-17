import { MsgPayload } from '../MsgBasePayload';
import { OutMessageType } from './OutMessageType';

/**
 * Interface representing a periodic device status report from a Mysa device.
 *
 * Unlike {@link DeviceV2Status} (message type 40), which devices send while a client-requested status-publishing window
 * is active, these reports (message type 30) are pushed by the device autonomously every few minutes without any prior
 * request. Observed in production on AC-V1 devices since July 2026; they appear to have replaced the request-driven
 * status stream.
 */
export interface DeviceV2StatusReport extends MsgPayload<OutMessageType.DEVICE_V2_STATUS_REPORT> {
  /** Source information identifying the device sending the status */
  src: {
    /** Reference identifier for the device */
    ref: string;
    /** Type identifier for the source device */
    type: number;
  };
  /** Status data payload containing current device measurements and settings */
  body: {
    /** Ambient temperature reading from the device sensor */
    ambTemp: number;
    /** Relative humidity percentage reading from the device sensor */
    hum: number;
    /** Current temperature setpoint setting */
    stpt: number;
    /** Current operating mode (same numeric mapping as state-change messages) */
    mode?: number;
  };
}
