import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BillService } from '../../../../services/bill.service';
import { ActivatedRoute } from '@angular/router';
import {Location} from '@angular/common';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';

@Component({
  selector: 'app-view-list',
  templateUrl: './view-list.component.html',
  styleUrls: ['./view-list.component.scss']
})
export class ViewListComponent implements OnInit {
  insert_duty={
    cd_no:"",
  }
  invoicenoch="";
date22:any;
 today=new Date();
data3:any;
data2:any;
// datas:any;
data:any;
hawb_billingInvoice_no:any;
frieght_charges:any;
for_test:any;
tot_f_charge:any;
fuel_s_charge:any;
c_g_s_t:any;
s_g_s_t:any;
i_g_s_t:any;
tot_net_amount:any;
invoice_number:any;
total_bag:any;
total_carton:any;
chargeable_weight:any;
sender_pincode:any;
clien_name:any;
r_logo=false;
r_address=false;
pdf_bill_data={
  remove_logo:undefined,
  remove_address:undefined
}
invoice_no:any;
single_bill:any;
o_id:any;
c_id:any;
f_date:any;
t_date:any;
  edit: any;
  invid: any;
  
  invedit: any;
  cdno: any;
  senderpincode: any;
 
  receiverpin: any;
  descity: any;
  recname: any;
  orgincity: any;
  chargewgt: any;
  rateperkg: any;
  cgst: any;
  totalpcs: any;
  totwgt: any;
  volwgt: any;
 
  senderadd: any;
  sendername: any;
  recadd: any;
  payment: any;
  isShowDiv = false;  
  charge: any;


  edi_ch={
    ip_billinginvoice_details_id:undefined,
    ip_pickup_charges:undefined,
    ip_delivery_charges:undefined,
    ip_vehicle_charges:undefined,
    ip_awb_charges:undefined,
    ip_odi_charges:undefined
  }
  invno: any;
  
  // datas={
  //   sender_address:undefined,
   
  // }
  
  // cd_no: any;
  

  constructor(public bill:BillService,private http:HttpClient,public route:ActivatedRoute,
   private _location: Location,public toastr: ToastrManager,public popupManager: PopupManager) { 
this.route.params.subscribe(data=>{
      this.hawb_billingInvoice_no=data['id'];
      this.clien_name=data['name'];
      this.o_id=data['o_id'];
      this.c_id=data['c_id'];
      this.f_date=data['f_date'];
      this.t_date=data['t_date'];
      // this.datas.invoice_no=data['in_no'];
      console.log('id',this.hawb_billingInvoice_no);
  
    })
    
  }
  print_pdf(bill_data){
  this.pdf_bill_data = bill_data[0];

}
print() {
  console.log("pdf",this.pdf_bill_data);
      this.pdf_bill_data.remove_logo=this.r_logo;
      this.pdf_bill_data.remove_address=this.r_address;
      this.bill.getPdf_viewlist(this.pdf_bill_data).subscribe(params=>{
      this.data3=params;
console.log("list3",this.data3);
window.open(this.data3.file_url)
      })
    }

getlist(hawb_billingInvoice_no){
    this.bill.getList(this.hawb_billingInvoice_no).subscribe(params=>{
      this.data3=params['data'];
      this.frieght_charges=params['data']['length'];
      console.log("length",this.frieght_charges)
      this.tot_f_charge=0;
      for (var i = 0; i < this.frieght_charges; i++) {
        this.tot_f_charge = params['data'][i]['freight_charge'] - this.tot_f_charge + this.tot_f_charge + this.tot_f_charge;
      }
      this.tot_f_charge=this.tot_f_charge.toFixed(2);
      this.fuel_s_charge=0;
      for (var i = 0; i < this.frieght_charges; i++) {
        this.fuel_s_charge = params['data'][i]['FSC_charge'] - this.fuel_s_charge + this.fuel_s_charge + this.fuel_s_charge;
      }
      this.fuel_s_charge=this.fuel_s_charge.toFixed(2);
      this.c_g_s_t=0;
      for (var i = 0; i < this.frieght_charges; i++) {
        this.c_g_s_t = params['data'][i]['CGST'] - this.c_g_s_t + this.c_g_s_t + this.c_g_s_t;
      }
      this.c_g_s_t=this.c_g_s_t.toFixed(2);
      this.s_g_s_t=0;
      for (var i = 0; i < this.frieght_charges; i++) {
        this.s_g_s_t = params['data'][i]['SGST'] - this.s_g_s_t + this.s_g_s_t + this.s_g_s_t;
      }
      this.s_g_s_t=this.s_g_s_t.toFixed(2);
      this.i_g_s_t=0;
      for (var i = 0; i < this.frieght_charges; i++) {
        this.i_g_s_t = params['data'][i]['IGST'] - this.i_g_s_t + this.i_g_s_t + this.i_g_s_t;
      }
      this.i_g_s_t=this.i_g_s_t.toFixed(2);
      this.tot_net_amount=0;
      for (var i = 0; i < this.frieght_charges; i++) {
        this.tot_net_amount = params['data'][i]['net_amount'] - this.tot_net_amount + this.tot_net_amount + this.tot_net_amount;
      }
      this.tot_net_amount=this.tot_net_amount.toFixed(2);
  // this.cdno=0;
  //     for (var i = 0; i < this.frieght_charges; i++) {
  //       // this.cdno = params['data'][i]['invoice_no'] - this.cdno + this.cdno + this.cdno;
  //       this.cdno = params['data'][i]['invoice_no'] - this.cdno;
  //       console.log('cdno',this.cdno )
  //     }
console.log("list3",this.data3);

  })
}

addcharges(){
  this.isShowDiv = true;
}
hide1(){
  this.isShowDiv=false;
}


addto(){
  this.bill.Addto(this.invoice_no).subscribe(res=>{
    if (res['status']=="success") {
      this.single_bill=res['data'];
      this.single_bill[0].InvoiceGenerateNumber=this.hawb_billingInvoice_no;
      this.bill.add_sinle_bill(this.single_bill).subscribe(f_res=>{
        if (f_res['code']==200) {
          this.toastr.successToastr('Add success','success');
          this.getlist(this.hawb_billingInvoice_no);
        }
        else{
          this.toastr.errorToastr('Add failed','failed');
        }
      })
    }
    else if(res['status']=="failed"){
      this.toastr.errorToastr('add failed','failed');
    }
  })
}
  ngOnInit() {
  	this.getlist(this.hawb_billingInvoice_no);
    
  }
  editcharge(id,id2){
    console.log('id',id)
    this.invno=id2
    this.bill.getcharge(id).subscribe(params=>{
      this.charge=params['data']
      console.log('ch',this.charge)   
      this.edi_ch.ip_awb_charges =  this.charge[0].awb_charges;
      this.edi_ch.ip_vehicle_charges=this.charge[0].vehicle_charges;
      this.edi_ch.ip_delivery_charges=this.charge[0].delivery_charges;
      this.edi_ch.ip_pickup_charges=this.charge[0].pickup_charges;
      this.edi_ch.ip_odi_charges=this.charge[0].odi_charges;
      this.edi_ch.ip_billinginvoice_details_id=this.charge[0].billinginvoiceid;
      // this.invoicenoch = this.invoice_no;
      // console.log('che', this.invoice_no )
    })
    
  }
  
  
  update_ch(){
    this.bill.update_charge(this.edi_ch).subscribe(res=>{
      if (res['code']== 200) {
        this.toastr.successToastr(' update success','success');
        
      }
      else{
        this.toastr.errorToastr('failed')
      }
    })
  }

  getval(val){
    console.warn(val)
  }
//   }
//     geteditinvoice(id){
    
//       this.bill.get_editinvoice(id).subscribe(params=>{
//         this.data3=params['data'];
//         this.frieght_charges=params['data']['length'];
//         console.log("length",this.frieght_charges)
//       // this.frieght_charges=params['data']['length'];
//       // console.log("sender_address",this.sender_address);
      
//         // cd
//         this.cdno=0;
//         for (var i = 0; i < this.frieght_charges; i++) {
//           this.cdno = params['data'][i]['invoice_no'] - this.cdno + this.cdno + this.cdno;
//           console.log('cdno',this.cdno)
//         }
//         this.cdno=this.cdno.toFixed(2);
//         this.senderpincode=0;
//         // sender(consignor)
//         for (var i = 0; i < this.frieght_charges; i++) {

//           this.senderpincode = params['data'][i]['sender_pincode'] - this.senderpincode + this.senderpincode + this.senderpincode;
//           console.log('senderpincode',this.senderpincode)
//         }
//         this.senderpincode=this.senderpincode.toFixed(2);
       
//         this.orgincity=0;
//         for (var i = 0; i < this.frieght_charges; i++)
//         {

//           this.orgincity = params['data'][i]['orgin_city'];
//           console.log('orgincity',this.orgincity)
//         }
        
//         this.senderadd="";
//         for (var i = 0; i < this.frieght_charges; i++) {
//           this.senderadd= params['data'][i]['sender_address'.toString()];
//           console.log('senderadd',params['data'][i]['sender_address'.toString()])

//         }
//         this.sendername="";
//         for (var i = 0; i < this.frieght_charges; i++) {
//           this.sendername= params['data'][i]['sender_name'.toString()];
//           console.log('sendername',params['data'][i]['sender_name'.toString()])

//         }
//         this.descity="";
//         // consigneedetails(receiver)
//         for (var i = 0; i < this.frieght_charges; i++) {
//           this.descity = params['data'][i]['destination_city'.toString()];
//           console.log('descity',params['data'][i]['destination_city'.toString()])
//         }
//         this.recname=0;
//         for (var i = 0; i < this.frieght_charges; i++) {
//           this.recname = params['data'][i]['receiver_name'.toString()];
//           console.log('recname',params['data'][i]['receiver_name'.toString()])
//         }
// this.recadd="";
//         for (var i = 0; i < this.frieght_charges; i++) {
//           this.recadd = params['data'][i]['receiver_address'.toString()];
//           console.log('recadd',params['data'][i]['receiver_address'.toString()])
//         }

//         this.chargewgt=0;
//       //  billingdetails
//       for (var i = 0; i < this.frieght_charges; i++) {
//         this.chargewgt = params['data'][i]['chargeable_weight'] - this.chargewgt + this.chargewgt + this.chargewgt;
//         console.log('chargewgt',this.chargewgt)
//       }
//       this.chargewgt=this.chargewgt.toFixed(2);
//       this.rateperkg=0;
//       for (var i = 0; i < this.frieght_charges; i++) {
//         this.rateperkg = params['data'][i]['rate_per_kg'] - this.rateperkg + this.rateperkg + this.rateperkg;
//         console.log('rateperkg',this.rateperkg)
//       }
//       this.rateperkg=this.rateperkg.toFixed(2);
//       this.totalpcs=0;
//       this.cgst=0;
//       for (var i = 0; i < this.frieght_charges; i++) {
//         this.cgst = params['data'][i]['CGST'] - this.cgst + this.cgst + this.cgst;
//         console.log('cgst',this.cgst)
//       }
//       this.cgst=this.cgst.toFixed(2);  
// this.totalpcs=0;
//       // addvolumetric
//       for (var i = 0; i < this.frieght_charges; i++) {
//         this.totalpcs = params['data'][i]['total_carton'] - this.totalpcs + this.totalpcs + this.totalpcs;
//         console.log('totalpcs',this.totalpcs)
//       }
//       this.totalpcs=this.totalpcs.toFixed(2);
//       this.totwgt=0;
//       for (var i = 0; i < this.frieght_charges; i++) {
//         this.totwgt = params['data'][i]['total_weight'] - this.totwgt + this.totwgt + this.totwgt;
//         console.log('actualwgt',this.totwgt)
//       }
//       this.totwgt=this.totwgt.toFixed(2);
//       this.volwgt=0;
//       for (var i = 0; i < this.frieght_charges; i++) {
//         this.volwgt = params['data'][i]['volumetric_weight'] - this.volwgt + this.volwgt + this.volwgt;
//         console.log('volwgt',this.volwgt)
//       }
//       this.volwgt=this.volwgt.toFixed(2);
// this.payment="";
//       // getselect
//       for (var i = 0; i < this.frieght_charges; i++) {
//         this.payment = params['data'][i]['payment_mode'.toString()];
//         console.log('payment_mode',params['data'][i]['payment_mode'.toString()])
//       }

      
          
//  })
//   }
  
  // edit(country)
  // {
  //   console.log('edit',country)
  
  //   this.valForm.controls['cdno'].setValue(country.country_code);
  // }


  delete(id){
    this.bill.delete_invoice(id).subscribe(res=>{
      if (res[0]['CODE']==200) {
        this.toastr.successToastr('delete success','success');
        this.getlist(this.hawb_billingInvoice_no);
      }
      else{
        this.toastr.errorToastr('delete failed','failed');
      }
    })
  }
}


