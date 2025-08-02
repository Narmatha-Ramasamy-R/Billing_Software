import { Component, OnInit, ViewChild } from '@angular/core';
import { GenerateBillServiceService } from "../../../services/generate-bill-service.service";
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrManager } from 'ng6-toastr-notifications';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { MasterServiceService } from '../../../services/master-service.service';
import { ExcelService } from '../../../excel.service';

@Component({
  selector: 'app-bill-generation',
  templateUrl: './bill-generation.component.html',
  styleUrls: ['./bill-generation.component.scss']
})
export class BillGenerationComponent implements OnInit {
  @ViewChild('single') single: any
  branch: any;
  customer: any;
  payment: any;
  from_date: any;
  to_date: any;
  datas: any;
  branchlist: any;
  customerlist: any;
  paymentlist: any;
  report = [];
  frieght_charges: any;
  for_test: any;
  tot_f_charge: any;
  fuel_s_charge: any;
  c_g_s_t: any;
  s_g_s_t: any;
  i_g_s_t: any;
  tot_net_amount: any;
  extra_amt: any;
  branch_code: any;
  myDate = new Date();
  Date: any;
  invoice_date: any;
  isChecked: any;
  selected: any;
  report_ch: any = [];
  userid: any;
  airlinesList: any;
  flightList: any;
  inv_load: boolean = false
  transList: any;
  orgList: any;
  organization: any;
  transit: any
  rate_per: number
  _fCharge: boolean;
  nextSl: any;
  fright: any;
  rate: number;
  cal: number;
  fright_ch: any;
  rate_kg: number;
  rate_cal: number;
  val_index: any;
  myArray: any;
  invList: any
  chargeList: any;
  addChargeList: any;
  charge =[
    {
      awb_charges: "",
      bill_amount: "",
      bill_name: "",
      bill_type: "",
      delivery_charges: "",
      extra_charges: "",
      gst_type: "",
      invoice_id: "",
      invoice_no: "",
      odi_charges: "",
      pickup_charges: "",
      vehicle_charges: "",
      other_charges:""
  
    }
  ] 
  InvoiceGenerateNumber: any
  valFnn: any;
  org_idd: any;
  valFnnn: any;
  org_cus: any;
  orgin_clientid: any;
  constructor(public service: GenerateBillServiceService, public toastr: ToastrManager,
    private datePipe: DatePipe, public router: Router, public mService: MasterServiceService,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService) {
    this.Date = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
  }

  checkall(isChecked) {
    console.log("isChecked", isChecked);
    for (var i = 0; i < this.report.length; i++) {
      this.report[i].isChecked = isChecked;
    }
    isChecked = "";
  }
  genBill() {
    if (this.InvoiceGenerateNumber) {
      if(this.report_ch.length>0){
        this.report_ch.forEach(e => {
          e['from_date']=this.from_date,
          e['to_date']=this.to_date
        });
      }
     console.log(this.report_ch)
      this.service.bill_gen(this.report_ch, this.InvoiceGenerateNumber).subscribe(res => {

        if (res['code'] == 200) {
          this.toastr.successToastr('Bill generated success', 'Success');
          this.single.hide()
          this.submit();
        }
        else {
          this.toastr.errorToastr('Bill generated failed', 'failed');
        }
      })
    }
    else {
      this.toastr.errorToastr('Please Enter Invoice Number!')
    }
  }
  branch_list() {
    this.service.get_branchs().subscribe(params => {
      this.branchlist = params.data;
      console.log('branchlist', this.branchlist)
    });
  }
  change_branch(value) {
    console.log('value', value)

    this.valFnn = this.branchlist.filter(d => d.origin_name == value)
    this.org_idd = this.valFnn[0].origin_id;
    console.log('this.valFnn', this.valFnn[0].origin_id)
  }
  gst_bill_status=''
  change_client(valuee) {
    // const orgid=this.
    console.log('value', valuee)
    this.valFnnn = this.customerlist.filter(e => e.client_name == valuee)
    this.orgin_clientid = this.valFnnn[0].origin_client_id;
    this.gst_bill_status = this.valFnnn[0].gst_bill_status;
    console.log('org_id', this.orgin_clientid)
    if(this.orgin_clientid != '1129'){
      if(this.valFnnn && this.gst_bill_status=="YES"){
        this.getNextSl(this.organization,this.branch,1)
  
      }else{
        this.getNextSl(this.organization,this.branch,2)
  
      }
    }else{
      this.getNextSl(this.organization,this.branch,3)

    }
   
    // this.org_cus =  this.valFnn[0].origin_id;
  }
  generate_bill() {
    this.report_ch = [];
    for (var i = 0; i < this.report.length; i++) {
      if (this.report[i].isChecked == true) {
        this.report_ch.push(this.report[i]);
      }
    }
    if (this.report_ch.length == 0 || this.report_ch.length == null) {
      this.toastr.errorToastr('NO shipment selected', 'failed');
    }
    else {
      this.report_ch[0].origin_branch_id = this.org_idd;
      this.report_ch[0].branchShortName = this.branch_code;
      this.report_ch[0].InvoiceGenerateNumber = this.branch_code;
      for (var i = 0; i < this.report_ch.length; i++) {
        this.report_ch[i].invoice_generate_date = this.invoice_date;
      }
    }
    if (this.report_ch) {
      this.invList = ""
      for (let i = 0; i < this.report_ch.length; i++) {
        this.invList = this.report_ch[i]['invoice_id'] + ',' + this.invList
      }
      this.invList = this.invList.slice(0, -1)
      console.log(this.invList.slice(0, -1), 'inv')
      this.mService.getAdd_Charge(this.invList).subscribe(params => {
        this.chargeList = params['data']
        this.addChargeList = this.chargeList
        console.log(this.addChargeList, 'sdd')
      })

      this.single.show()
    }
    else {
      this.toastr.errorToastr('please select AWB')
    }
  }
  getAirlines() {
    this.mService.get_airLines().subscribe(branch => {
      this.airlinesList = branch['data'];
    })
  }
  getTrans() {
    this.service.get_service().subscribe(branch => {
      this.transList = branch['data'];
    })
  }
  getOrg() {
    this.service.getOrg().subscribe(branch => {
      this.orgList = branch['data'];
    })
  }
  getFlightNo() {
    this.mService.get_flightNo().subscribe(branch => {
      this.flightList = branch['data'];
    })
  }

  // customer_list() {
  //   this.service.get_customer(this.branch).subscribe(params => {
  //     this.customerlist = params['data'];
  //     this.get_code();
  //   });
  // }
  organization_id=0
  br=0
  customer_list_by_org(org, br) {
    this.br = this.org_idd
    this.organization_id=org
   const flag ='-1'
    if (org && br) {
      this.service.customer_list_by_org(org, this.br).subscribe(params => {
        
        this.customerlist = params['data'];
        console.log('customer', this.customerlist)
        // this.getNextSl(br,org,flag)

        this.get_code();
      });
    }
  }
  getNextSl(br,org,flag) {
    this.service.getNextSl(this.organization_id,this.br,1).subscribe(data => {
      this.nextSl = data['data'][0]['NEXT_S_NO']
      this.InvoiceGenerateNumber=data['data'][0]['NEXT_S_NO']
    })
  }
  get_code() {
    this.service.get_origin_code(this.branch).subscribe(data => {
      this.branch_code = data['data'][0]['origin_code'];
    })
  }

  payment_list() {
    this.service.get_payment().subscribe(params => {
      this.paymentlist = params.data;
      console.log('paymentlist', this.paymentlist)
    });
  }
  updateTotals(report: any): void {
    const freightCharge = parseFloat(report.freight_charge) || 0;
    const fsc = parseFloat(report.FSC) || 0;

    // Calculate SGST and CGST (9% each)
    const taxableAmount = freightCharge + fsc;
    const sgst = (taxableAmount * 0.09).toFixed(2); // 9% of taxable amount
    const cgst = (taxableAmount * 0.09).toFixed(2); // 9% of taxable amount

    // If IGST is applicable (adjust logic if needed)
    const igst = (taxableAmount * 0.18).toFixed(2); // 18% for IGST

    // Update the values in the report object
    report.SGST = parseFloat(sgst); // Convert back to number
    report.CGST = parseFloat(cgst); // Convert back to number
    // report.IGST = parseFloat(igst); // Convert back to number

    // Calculate total amount
    const totalAmount = taxableAmount + parseFloat(sgst) + parseFloat(cgst) + parseFloat(igst);
    report.net_amount = parseFloat(totalAmount.toFixed(2)); // Ensure two decimals
  }


  export(): void {
    if (this.report == null || this.report == undefined || this.report.length == 0) {
      this.toastr.errorToastr('No Bill here!')
    } else {
      this.excelService.exportAsExcelFile(this.report, 'Bill Report');
    }
  }

  // transChage(type)
  // {
  //   if(type == '16')
  //   {
  //     this._fCharge = true
  //   }
  //   else
  //   {
  //     this._fCharge = false
  //   }
  // }

  submit() {
    this.inv_load = true;
    this.report = [];
    this.datas = {
      branch: this.org_idd,
      customer: this.orgin_clientid,
      payment: this.payment,
      from_date: this.from_date,
      to_date: this.to_date,
      invoice_date: this.invoice_date,
      transit: this.transit,
      org: this.organization,
    };

    this._fCharge = true; // Uncomment if conditionally required

    this.service.getbill_report(this.datas).subscribe(
      (param: any) => {
        console.log('this.datas', this.datas);

        const data = param['data'];
        if (!data || data.length === 0) {
          this.toastr.warningToastr('No bill Found', 'Alert');
          this.inv_load = false;
          return;
        }

        this.report = data.map((e: any) => ({
          ...e,
          freight_charge: Number(e.freight_charge).toFixed(2),
          FSC: Number(e.FSC).toFixed(2),
          SGST: Number(e.SGST).toFixed(3),
          CGST: Number(e.CGST).toFixed(3),
          IGST: Number(e.IGST).toFixed(3),
          isChecked: true,
          rate_per: 0,
          mode: e.transit_type_name === "SURFACE"
            ? "S"
            : e.transit_type_name === "AIR"
              ? "A"
              : e.transit_type_name ,// Keep the original value if not "SURFACE" or "AIR"
          prd: e.document_type =="NON_DOCUMENTS" ? "N" : e.document_type =="DOCUMENTS" ? "D" : e.document_type
        }));

        this.calculateTotals(data);
        this.inv_load = false;
      },
      (error) => {
        this.inv_load = false;
      }
    );
  }
  private calculateTotals(data: any[]) {
    this.tot_f_charge = this.calculateSum(data, 'freight_charge');
    this.fuel_s_charge = this.calculateSum(data, 'FSC');
    this.extra_amt = this.calculateSum(data, 'extra_bill_amount') |0;

    const totalCharges = Number(this.tot_f_charge) + Number(this.fuel_s_charge);
    this.c_g_s_t = Number((totalCharges * 0.09).toFixed(2));
    this.s_g_s_t = Number((totalCharges * 0.09).toFixed(2));

    // IGST calculation is still commented out, you can include it if needed
    // this.i_g_s_t = this.calculateSum(data, 'IGST');

    // Calculate total net amount and ensure it's fixed to 2 decimal places
    this.tot_net_amount = Number(
      (totalCharges+
        this.extra_amt +
        this.c_g_s_t +
        this.s_g_s_t).toFixed(2)
    );
  }



  private calculateSum(data: any[], field: string): number {
    return data.reduce((sum, item) => sum + Number(item[field] || 0), 0).toFixed(2);
  }

  reset() {
    this.submit()
    this.branch = "",
      this.customer = "",
      this.payment = "",
      this.invoice_date = ""
  }
  ngOnInit() {
    this.userid = this.storage.get("logdata");
    if (this.userid == null || this.userid == undefined || this.userid == "") {
      this.router.navigate(['login']);
    }
    this.isChecked = true;
    this.invoice_date = this.Date;
    this.from_date = this.Date;
    this.to_date = this.Date;
    this.branch_list();
    this.getOrg();
    this.payment_list();
    this.getAirlines()
    this.getFlightNo()
    this.getTrans();
    this.payment = "",
      this.branch = "",
      this.customer = "",
      this.organization = "",
      this.transit = ""
    this._fCharge = false
  }
  enter() {
    this.myArray = this.report
    console.log('fre', this.myArray[this.val_index]['freight_charge'], this.report[this.val_index]['rate'])
    this.rate_cal = this.report[this.val_index]['rate']
    this.rate = Number(this.cal) * Number(this.rate_cal)
    this.myArray[this.val_index]['freight_charge'] = this.rate
    if (this.myArray[this.val_index]['IGST'] < 0) {
      this.myArray[this.val_index]['IGST'] = this.myArray[this.val_index]['freight_charge'] * 18 / 100

    }
    else {
      this.myArray[this.val_index]['SGST'] = this.myArray[this.val_index]['freight_charge'] * 9 / 100
      this.myArray[this.val_index]['CGST'] = this.myArray[this.val_index]['freight_charge'] * 9 / 100
      this.myArray[this.val_index]['net_amount'] = (this.myArray[this.val_index]['freight_charge'] + this.myArray[this.val_index]['SGST'] + this.myArray[this.val_index]['CGST'] + this.myArray[this.val_index]['IGST'])

      console.log('change', this.myArray[this.val_index]['IGST'] > 0, this.myArray[this.val_index]['IGST'])
    }
    // this.myArray[this.val_index]['SGST']=this.myArray[this.val_index]['freight_charge'] * 9 /100
    // this.myArray[this.val_index]['CGST']=this.myArray[this.val_index]['freight_charge'] * 9 /100
    // this.myArray[this.val_index]['IGST']=this.myArray[this.val_index]['freight_charge'] * 18 /100
    // this.myArray[this.val_index]['net_amount'] =this.myArray[this.val_index]['SGST']+  this.myArray[this.val_index]['CGST']+  this.myArray[this.val_index]['IGST']

  }
  sumOfFreight(amt1, amt2) {
    return (Number(amt1) + Number(amt2)).toFixed(2);
  }
  edit(i) {
    this.val_index = i
    // console.log(this.val_index,'eddd')
    this.cal = this.report[i].total_weight
    this.fright_ch = this.report[i].freight_charge

  }

  update_charges() {
    this.charge = this.addChargeList.map(item => ({
      invoice_no: item.invoice_no,
      awb_charges: item.awb_charges,
      invoice_id: item.invoice_id,
      vehicle_charges: item.vehicle_charges,
      odi_charges: item.odi_charges,
      pickup_charges: item.pickup_charges,
      gst_type: item.gst_type,
      bill_amount: item.bill_amount,
      bill_name: item.bill_name,
      bill_type: item.bill_type,
      extra_charges: item.extra_charges,
      delivery_charges: item.delivery_charges,
      other_charges:item.other_charges
    }));
  
    console.log(this.charge, 'charges updated');
    
    this.mService.update_charge(this.charge).subscribe(res => {
      console.log('Update response:', res);
    });
  }

}
