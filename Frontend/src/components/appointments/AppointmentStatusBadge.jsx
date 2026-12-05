// import { STATUS_OPTIONS } from '../../utils/constants';

// const AppointmentStatusBadge = ({ status }) => {
//   const option = STATUS_OPTIONS.find((item) => item.value === status);
//   return (
//     <span className={`badge badge-soft rounded-full ${option?.badge || 'badge-neutral'}`}>
//       {option?.label || status}
//     </span>
//   );
// };

// export default AppointmentStatusBadge;

import { STATUS_OPTIONS } from '../../utils/constants'

const AppointmentStatusBadge = ({ status }) => {
    const option = STATUS_OPTIONS.find((item) => item.value === status)

    return (
        <span
            className={`badge badge-soft gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 font-mulish text-xs font-semibold ${
                option?.badge || 'badge-neutral'
            }`}
        >
            <span className='h-1.5 w-1.5 rounded-full bg-current' />
            {option?.label || status}
        </span>
    )
}

export default AppointmentStatusBadge
