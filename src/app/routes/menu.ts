
const Dashboard = {
    text: 'Dashboard',
    link: '/dashboard/v1',
    icon: 'icon-speedometer',


};
// const Home = {
//     text: 'Home',
//     link: '/home',
//     icon: 'icon-home'
// };

const Masters = {
    text: 'Masters',
    // link: '/dashboard/v1',
    icon: 'icon-home',
    submenu: [
        // {
        //     text: 'Tariff',
        //     link: '/masters',
            
        // },
        {
            text: 'Facility Master',
            link: '/facility',
        },
        {
            text: 'Zone Master',
            link: '/zonemaster',
        },
        {
            text: 'Facility-AWB Mapping',
            link: '/facility-awb-mapping',
        },
        {
            text: 'Zone Mapping',
            link: '/zonemapping',
        },
       
        {
            text: 'Zone Tariff',
            link: '/masters',
        },
        // {
        //     text: 'Client',
        //     link: '/client',
        // },
        // {
        //     text: 'Origin Branch',
        //     link: '/origin-branch',
        // },
        // {
        //     text: 'Warehouse',
        //     link: '/Warehouse',
        // },
        
        // {
        //     text: 'DeliveryLocation',
        //     link: '/DeliveryLocation',
        // },
        // {
        //     text: 'Service',
        //     link: '/facility',
        // },
       
        // {
        //     text: 'Zone Mapping',
        //     link: '/speciality',
        // },
   
        // {
        //     text: 'Zone Country Mapping',
        //     link: '/zone-country-mapping',
        // },
   
        // {
        //     text: 'Zone Tariff',
        //     link: '/zone-tariff',
        // },
        // {
        //     text: 'FSC Charge',
        //     link: '/fsc-charge-update',
        // },
        // {
        //     text: 'ESS Charge',
        //     link: '/ess-charge-update',
        // },
        // {
        //     text: 'AWB Updation',
        //     link: '/awb-updation',
        // }
   
            ]
};
const bill = {
    text: 'Bill Generation',
    link: '/bill-generation',
    icon: 'icon-note',


};
const billview = {
    text: 'Bill View',
    link: '//bill-view/ / /0000-00-00/0000-00-00',
    icon: 'icon-notebook',


};
// const Masters = {
//     text: 'Masters',
//     link: '/masters',
//     icon: 'icon-home'
// };
// const Reports = {
//     text: 'Reports',
//     // link: '/dashboard/v1',
//     icon: 'icon-note',
//     sub: [
//         {
//              text: 'Non Billing',
//              link: '/non-billing',
//         },
        
//         {
//             text: 'Bill View',
//             link: '/bill-view/ / /0000-00-00/0000-00-00',
//         },
//         {
//             text: 'Inter Bill View',
//             link: '/Inter_bill-view/ / /0000-00-00/0000-00-00',
//         },
//         {
//             text: 'Booking Report',
//             link: '/booking-report',
//         },
//          {
//             text: 'Without Sale Entry',
//             link: '/without-sale-entry',
//         },
//         {
            
//             text: 'Cd view and modify',
//             link: '/cd-view-modify',
//         }
        
//     ]
// };

export const menu = [
  
  //  Home,
    Dashboard,
    Masters,
   // Reports,
    bill,
    billview
];
