import { LayoutComponent } from '../layout/layout.component';

import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
// import { RecoverComponent } from './pages/recover/recover.component';
// import { LockComponent } from './pages/lock/lock.component';
// import { MaintenanceComponent } from './pages/maintenance/maintenance.component';
// import { Error404Component } from './pages/error404/error404.component';
// import { Error500Component } from './pages/error500/error500.component';
import { MastersComponent } from './masters/masters.component';
import { ZonemappingComponent } from './zonemapping/zonemapping.component';
import { ZonemasterComponent } from './zonemaster/zonemaster.component';
import { FacilityComponent } from './facility/facility.component';
import { FacilityAwbMappingComponent } from './facility-awb-mapping/facility-awb-mapping.component';
import { BillGenerationComponent } from './reports/bill-generation/bill-generation.component'
import { BillViewComponent } from './reports/bill-view/bill-view.component';
import { InvoiceIssuingComponent } from './reports/invoice-issuing/invoice-issuing.component';
import { WithoutSaleEntryComponent } from './reports/without-sale-entry/without-sale-entry.component';
import { ViewListComponent } from './reports/bill-view/view-list/view-list.component';
// import { BillGenerationEditComponent } from './reports/bill-generation-edit/bill-generation-edit.component';
import { TallyFormComponent } from './reports/tally-form/tally-form.component';
import { ViewTallyComponent } from './reports/tally-form/view-tally/view-tally.component';
import { GstReportComponent } from './reports/gst-report/gst-report.component';
import { EInvoiceComponent } from './report/e-invoice/e-invoice.component';
import { IrnUpdateComponent } from './report/irn-update/irn-update.component';
import { InterBillGeerationComponent } from './reports/inter-bill-geeration/inter-bill-geeration.component';
import { InterBillViewComponent } from './reports/inter-bill-view/inter-bill-view.component';
import { PaymentUpdateComponent } from './reports/payment-update/payment-update.component';

export const routes = [
{ path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
    },

    {
        path: '',
        component: LayoutComponent,
        children: [
            { path: '', redirectTo: 'login', pathMatch: 'full' },
            { path: 'dashboard', loadChildren: './dashboard/dashboard.module#DashboardModule' },
            { path: 'masters', component:MastersComponent},
            { path: 'zonemapping', component:ZonemappingComponent},
            { path: 'zonemaster', component:ZonemasterComponent},
            { path: 'facility', component:FacilityComponent},
            { path: 'facility-awb-mapping', component:FacilityAwbMappingComponent},
            { path: 'bill-generation', component:BillGenerationComponent },
            { path: 'inter_Bill_Gen', component:InterBillGeerationComponent  },
            { path: 'bill-view/:o_id/:c_id/:f_date/:t_date', component:BillViewComponent},
            { path: 'Inter_bill-view/:o_id/:c_id/:f_date/:t_date', component:InterBillViewComponent},
            { path: 'invoice-issuing', component:InvoiceIssuingComponent},
            { path: 'without-sale-entry', component:WithoutSaleEntryComponent},
            { path: 'view-list/:id/:name/:o_id/:c_id/:f_date/:t_date', component:ViewListComponent },
            { path: 'tally/:o_id/:c_id/:f_date/:t_date', component:TallyFormComponent },
            { path: 'tally-view/:id/:name/:o_id/:c_id/:f_date/:t_date', component:ViewTallyComponent },
            { path: 'gst_report', component:GstReportComponent },
            { path: 'e-invoice', component:EInvoiceComponent },
            { path: 'irn-update', component:IrnUpdateComponent },
            { path: 'CustomerPayment', component:PaymentUpdateComponent },
            
         
         
            
        ]
    },

    // Not lazy-loaded routes
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    // { path: 'recover', component: RecoverComponent },
    // { path: 'lock', component: LockComponent },
    // { path: 'maintenance', component: MaintenanceComponent },
    // { path: '404', component: Error404Component },
    // { path: '500', component: Error500Component },

    // Not found
    { path: '**', redirectTo: 'login' }

];
