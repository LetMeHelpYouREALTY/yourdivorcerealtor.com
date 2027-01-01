import {
  BROKERAGE_NAME,
  NAP_ADDRESS_LOCALITY,
  NAP_ADDRESS_REGION,
  NAP_POSTAL_CODE,
  NAP_STREET_ADDRESS,
  REAL_ESTATE_LICENSE_NV,
} from '@/lib/site-contact';

/** Dr. Jan Duffy with Nevada license — inline prose. */
export const AGENT_LICENSE_INLINE = `Dr. Jan Duffy (${REAL_ESTATE_LICENSE_NV})`;

/**
 * Full GBP office line for body copy (must match LocalBusiness JSON-LD).
 */
export const GBP_OFFICE_INLINE = `${BROKERAGE_NAME}, ${NAP_STREET_ADDRESS}, ${NAP_ADDRESS_LOCALITY}, ${NAP_ADDRESS_REGION} ${NAP_POSTAL_CODE}`;
