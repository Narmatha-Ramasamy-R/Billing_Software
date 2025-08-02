import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { BillService } from '../../../services/bill.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { ExcelService } from '../../../excel.service';
import { GenerateBillServiceService } from '../../../services/generate-bill-service.service'
import { MasterServiceService } from '../../../services/master-service.service';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-inter-bill-geeration',
  templateUrl: './inter-bill-geeration.component.html',
  styleUrls: ['./inter-bill-geeration.component.scss']
})
export class InterBillGeerationComponent implements OnInit {
  @ViewChild('single') single: any
  branch: any;
  TObranch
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
  inv_load:boolean=false
  transList: any;
  orgList: any;
  organization:any;
  transit:any
  rate_per:number
  _fCharge: boolean;
  nextSl: any;
  fright: any;
  rate: number;
  cal: number;
  fright_ch: any;
  rate_kg: number;
  rate_cal: number;
  val_index:any;
  myArray:any;
  invList: any
  chargeList: any;
  addChargeList: any;
  charge={
    awb_charges: "",
    bill_amount: "",
    bill_name:"",
    bill_type: "",
    delivery_charges: "",
    extra_charges: "",
    gst_type:  "",
    invoice_id:  "",
    invoice_no: "",
    odi_charges: "",
    pickup_charges: "",
    vehicle_charges :  ""
    
  };
  vendor_name=""
  ExtraCharges=[]
  InvoiceGenerateNumber:any
  valFnn: any;
  org_idd: any;
  valFnnn: any;
  org_cus: any;
  orgin_clientid: any;
  constructor(private fb: FormBuilder,public service: GenerateBillServiceService, public toastr: ToastrManager,
    private datePipe: DatePipe, public router: Router, public mService: MasterServiceService,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService,private excelService: ExcelService) {
    this.Date = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
  }

  checkall(isChecked) {
    console.log("isChecked", isChecked);
    for (var i = 0; i < this.report.length; i++) {
      this.report[i].isChecked = isChecked;
    }
    isChecked = "";
  }
  fsc_percent=0
  genBill() {
    const invoiceData: any = {
      hawb_billing_id: this.InvoiceGenerateNumber || '',
    };

    // Loop to add other charges dynamically
    this.otherCharges.forEach((charge, index) => {
      invoiceData[`other_charge_name${index + 1}`] = charge.name || '';
      invoiceData[`other_charge_amt${index + 1}`] = charge.amount || '';
    });
    console.log('Generated Invoice Data:', invoiceData);
    this.report_ch.forEach(d => {
      d.from_date=this.from_date,
      d.to_date=this.to_date,
      d.fsc_percent=this.fsc_percent
      d.origin_id=this.branch
      d.to_origin=this.TObranch
    });
    if(this.InvoiceGenerateNumber)
    {
      this.service.bill_gen1_new(this.report_ch,this.InvoiceGenerateNumber).subscribe(res => {
        
        if (res['code'] == 200) {
          this.updateOtherCharges(invoiceData)

          this.toastr.successToastr('Bill generated success', 'Success');
          this.single.hide()
          this.submit();
        }
        else {
          this.toastr.errorToastr('Bill generated failed', 'failed');
        }
      })
    }
    else
    {
      this.toastr.errorToastr('Please Enter Invoice Number!')
    }
  }
  updateOtherCharges(data){
    this.service.update_othercharges(data).subscribe(data=>{
      console.log(data)
    })
  }
  branch_list() {
    this.service.get_branchs().subscribe(params => {
      this.branchlist = params.data;
      console.log('branchlist', this.branchlist)
    });
  }
  change_branch(value){
    console.log('value',value)
    
  this.valFnn = this.branchlist.filter(d=>d.origin_name == value)
 this.org_idd =  this.valFnn[0].origin_id;
  console.log('this.valFnn',  this.valFnn[0].origin_id )
  }
  change_client(valuee){
    console.log('value',valuee)
    this.valFnnn = this.customerlist.filter(e=>e.client_name == valuee)
    this.orgin_clientid = this.valFnnn[0].origin_client_id;
    console.log('org_id', this.orgin_clientid)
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
    if(this.report_ch)
    {
      this.invList=""
      for(let i=0;i<this.report_ch.length;i++)
      {
        this.invList = this.report_ch[i]['invoice_id']+','+ this.invList
      }
      this.invList = this.invList.slice(0,-1)
      console.log(this.invList.slice(0,-1),'inv')
      // this.mService.getAdd_Charge(this.invList).subscribe(params=>{
      //   this.chargeList = params['data']
      //   this.addChargeList = this.chargeList
      //   console.log( this.addChargeList,'sdd')
      // })
      
      this.single.show()
    }
    else{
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
  fscPercent=0
  customer_list_by_org(org, br) {
    // if(th)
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
    this.service.getNextSl(this.organization_id,this.br,flag).subscribe(data => {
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
    console.log(this.form.value.selectedOptions.join(", "))
    console.log('this.form.value.selectedOptions.join(", ")')
    this.inv_load = true
    this.report =[]
    this.datas = {
      from_date: this.from_date,
      to_date:this.to_date,
      org_id: this.branch,
      awb_type: this.form.value.selectedOptions.join(','),
      courier_name: -1,
    }
    if(this.selectedType=='awb'){
      this.datas.awb_type=this.form.value.selectedOptions.join(',');
      this.datas.courier_name=-1;
    }else if(this.selectedType =='vendor'){
      this.datas.awb_type=-1;
      this.datas.courier_name=this.vendor_name;
    }
    // if(this.transit == '16' || this.transit == '9')
    // {
      this._fCharge = true
    // }
    // else
    // {
    //   this._fCharge = false
    // }
    this.service.sp_customer_interbill_generation_list(this.datas).subscribe(param => {
      console.log('this.datas',this.datas)
      this.report = param['data'];
      if(this.report.length>0){
        this.report.forEach(d=>{
          d.vendor_wt=Number(d.vendor_wt).toFixed(3),
          d.Total_amt=Number(d.Total_amt).toFixed(2),
         d.prd= d.prd =="NON_DOCUMENTS" ? "N" : d.prd =="DOCUMENTS" ? "D" : d.prd,
         d.MODE= d.MODE =="SURFACE" ? "S" : d.MODE =="AIR" ? "A" : d.MODE


        })
      }
      this.inv_load=false;
      // if (this.report.length == 0) {
      //   this.toastr.warningToastr('No bill Found', 'Alert');
      //   this.inv_load = false
      // }
      // this.inv_load = false
      // for (var i = 0; i < this.report.length; ++i) {
      //   this.report[i].isChecked = true;
      //   this.report[i].rate_per = 0;
      // }
      // this.frieght_charges = param['data']['length'];
      // this.tot_f_charge = 0;
      // for (var i = 0; i < this.frieght_charges; i++) {
      //   this.tot_f_charge = param['data'][i]['freight_charge'] - this.tot_f_charge + this.tot_f_charge + this.tot_f_charge;
      // }
      // this.tot_f_charge = this.tot_f_charge.toFixed(2);
      // this.fuel_s_charge = 0;
      // for (var i = 0; i < this.frieght_charges; i++) {
      //   this.fuel_s_charge = param['data'][i]['FSC_charge'] - this.fuel_s_charge + this.fuel_s_charge + this.fuel_s_charge;
      // }
      // this.fuel_s_charge = this.fuel_s_charge.toFixed(2);
      // this.extra_amt = 0;
      // for (var i = 0; i < this.frieght_charges; i++) {
      //   this.extra_amt = param['data'][i]['extra_bill_amount'] - this.extra_amt + this.extra_amt + this.extra_amt;
      // }
      // this.extra_amt = this.extra_amt.toFixed(2);
      // this.c_g_s_t = 0;
      // for (var i = 0; i < this.frieght_charges; i++) {
      //   this.c_g_s_t = param['data'][i]['CGST'] - this.c_g_s_t + this.c_g_s_t + this.c_g_s_t;
      // }
      // this.c_g_s_t = this.c_g_s_t.toFixed(2);
      // this.s_g_s_t = 0;
      // for (var i = 0; i < this.frieght_charges; i++) {
      //   this.s_g_s_t = param['data'][i]['SGST'] - this.s_g_s_t + this.s_g_s_t + this.s_g_s_t;
      // }
      // this.s_g_s_t = this.s_g_s_t.toFixed(2);
      // this.i_g_s_t = 0;
      // for (var i = 0; i < this.frieght_charges; i++) {
      //   this.i_g_s_t = param['data'][i]['IGST'] - this.i_g_s_t + this.i_g_s_t + this.i_g_s_t;
      // }
      // this.i_g_s_t = this.i_g_s_t.toFixed(2);
      // this.tot_net_amount = 0;
      // for (var i = 0; i < this.frieght_charges; i++) {
      //   this.tot_net_amount = param['data'][i]['net_amount'] - this.tot_net_amount + this.tot_net_amount + this.tot_net_amount;
      // }
      // this.tot_net_amount = this.tot_net_amount.toFixed(2);


    },
    error=>{this.inv_load = false});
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
    this.get_wantalpha()
    this.get_vendor()
    this.payment = "",
    this.branch = "",
    this.customer = "",
    this.organization="",
    this.transit=""
    this._fCharge=false
    this.form = this.fb.group({
      selectedOptions: [[]], // Initialize with an empty array
    });

  }
enter(){
  this.myArray= this.report 
  console.log('fre',this.myArray[this.val_index]['freight_charge'],this.report[this.val_index]['rate'])
  this.rate_cal=this.report[this.val_index]['rate']
  this.rate = Number(this.cal) * Number(this.rate_cal)
  this.myArray[this.val_index]['freight_charge']= this.rate 
  if(this.myArray[this.val_index]['IGST'] < 0){
    this.myArray[this.val_index]['IGST']=this.myArray[this.val_index]['freight_charge'] * 18 /100
    
  }
  else{
    this.myArray[this.val_index]['SGST']=this.myArray[this.val_index]['freight_charge'] * 9 /100
  this.myArray[this.val_index]['CGST']=this.myArray[this.val_index]['freight_charge'] * 9 /100
  this.myArray[this.val_index]['net_amount']=(this.myArray[this.val_index]['freight_charge']+this.myArray[this.val_index]['SGST']+  this.myArray[this.val_index]['CGST']+ this.myArray[this.val_index]['IGST'])
    
    console.log('change',this.myArray[this.val_index]['IGST'] > 0,this.myArray[this.val_index]['IGST'] )
  }
  // this.myArray[this.val_index]['SGST']=this.myArray[this.val_index]['freight_charge'] * 9 /100
  // this.myArray[this.val_index]['CGST']=this.myArray[this.val_index]['freight_charge'] * 9 /100
  // this.myArray[this.val_index]['IGST']=this.myArray[this.val_index]['freight_charge'] * 18 /100
  // this.myArray[this.val_index]['net_amount'] =this.myArray[this.val_index]['SGST']+  this.myArray[this.val_index]['CGST']+  this.myArray[this.val_index]['IGST']
 
}
edit(i){
  this.val_index=i
  // console.log(this.val_index,'eddd')
  this.cal=this.report[i].total_weight
  this.fright_ch=this.report[i].freight_charge
  
}

update_charges() {
  this.ExtraCharges=[];
for (let i = 0; i < this.addChargeList.length; i++) {
 this.charge.invoice_no = this.addChargeList[i]['invoice_no'];
 this.charge.awb_charges = this.addChargeList[i]['awb_charges'];
 this.charge.invoice_id = this.addChargeList[i]['invoice_id'];
 this.charge.vehicle_charges = this.addChargeList[i]['vehicle_charges'];
 this.charge.odi_charges = this.addChargeList[i]['odi_charges'];
 this.charge.pickup_charges = this.addChargeList[i]['pickup_charges'];
 this.charge.gst_type = this.addChargeList[i]['gst_type'];
 this.charge.bill_amount = this.addChargeList[i]['bill_amount'];
 this.charge.bill_name = this.addChargeList[i]['bill_name'];
 this.charge.bill_type = this.addChargeList[i]['bill_type'];
 this.charge.extra_charges = this.addChargeList[i]['extra_charges'];
 this.charge.delivery_charges = this.addChargeList[i]['delivery_charges'];
  
  this.ExtraCharges.push(this.charge)
}
console.log(this.charge.invoice_no ,'chrage')
  this.mService.update_charge(this.ExtraCharges).subscribe(res => {
  })
}
form!: FormGroup;
options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];
selectedOptions: string[] = [];
toggleSelection(event: any, value: string): void {
  const selectedOptions = [...this.form.value.selectedOptions]; // Clone the array
  if (event.target.checked) {
    selectedOptions.push(value);
  } else {
    const index = selectedOptions.indexOf(value);
    if (index >= 0) {
      selectedOptions.splice(index, 1);
    }
  }
  this.form.patchValue({ selectedOptions }); // Update the form control
}

printSelectedOptions(): void {
  console.log(this.form.value.selectedOptions.join(", "));
}


isSelected(value: string): boolean {
  return this.selectedOptions.includes(value);
}
get_alpha
get_wantalpha() {
  // this.bill = this.user_details[0].pointId
  this.service.get_alpha('').subscribe(data => {
    this.get_alpha = data;
    console.log('this.get_alpha',this.get_alpha)

  })
}
VendorName
get_vendor(){
  this.service.get_vendor().subscribe(data=>{
    this.VendorName=data
  })
}
// vendor_name: string = '';
selectedType: string = '';
// toggleSelection(event: any, awbType: string) {
//   const selectedOptions = this.form.value.selectedOptions || [];
//   if (event.target.checked) {
//     selectedOptions.push(awbType);
//   } else {
//     const index = selectedOptions.indexOf(awbType);
//     if (index > -1) {
//       selectedOptions.splice(index, 1);
//     }
//   }
//   this.form.patchValue({ selectedOptions });
// }
otherCharges: { name: string; amount: string }[] = [{ name: '', amount: '' }];

addCharge() {
  if (this.otherCharges.length < 5) {
    this.otherCharges.push({ name: '', amount: '' });
  }
}

removeCharge(index: number) {
  if (this.otherCharges.length > 1) {
    this.otherCharges.splice(index, 1);
  }
}   
toggleVisibility() {
  console.log('Selected Type:', this.selectedType);
}
}
