import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslatorService } from '../core/translator/translator.service';
import { MenuService } from '../core/menu/menu.service';
import { SharedModule } from '../shared/shared.module';
import { PagesModule } from './pages/pages.module';

import { menu } from './menu';
import { routes } from './routes';
import { MastersComponent } from './masters/masters.component';
import { BillGenerationComponent } from './reports/bill-generation/bill-generation.component';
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
import { ZonemappingComponent } from './zonemapping/zonemapping.component';
import { ZonemasterComponent } from './zonemaster/zonemaster.component';
import { FacilityComponent } from './facility/facility.component';
import { FacilityAwbMappingComponent } from './facility-awb-mapping/facility-awb-mapping.component';




@NgModule({
    imports: [
        SharedModule,
        RouterModule.forRoot(routes, { useHash: true }),
        PagesModule
    ],
    declarations: [MastersComponent, BillGenerationComponent, BillViewComponent, InvoiceIssuingComponent, WithoutSaleEntryComponent, ViewListComponent, TallyFormComponent, ViewTallyComponent, GstReportComponent, EInvoiceComponent, IrnUpdateComponent, InterBillGeerationComponent, InterBillViewComponent, PaymentUpdateComponent, ZonemappingComponent, ZonemasterComponent, FacilityComponent, FacilityAwbMappingComponent,],
    exports: [
        RouterModule
    ]
})

export class RoutesModule {
    constructor(public menuService: MenuService, tr: TranslatorService) {
        menuService.addMenu(menu);
    }
}
