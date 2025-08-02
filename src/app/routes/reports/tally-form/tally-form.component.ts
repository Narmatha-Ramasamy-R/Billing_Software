import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Router,ActivatedRoute } from '@angular/router';
import { BillService } from '../../../services/bill.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import {LOCAL_STORAGE, WebStorageService} from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import {ExcelService} from '../../../excel.service';

@Component({
  selector: 'app-tally-form',
  templateUrl: './tally-form.component.html',
  styleUrls: ['./tally-form.component.scss']
})
export class TallyFormComponent implements OnInit {

  data:any;
data1:any;
data2:any;
userid:any;
log_name:any;
data3:any;
datas={
  origin_id:undefined,
  origin_client_id:undefined,
  to_date:undefined,
  from_date:undefined
}
datas2:any;
r_logo=false;
r_address=false;
pdf_bill_data={
  remove_logo:undefined,
  remove_address:undefined
  }
  myDate = new Date();
  Date:any;
  o_id:any;
c_id:any;
f_date:any;
t_date:any;
edit_id:any;
btn:any;
comboBox:any;
login_point_id:any;
edit_data={
  invoice:undefined,
  reference:undefined,
  remarks:undefined,
}
excel_data:any=[];
print_report:any;
bill_export_list:any;
tot_net_amount:any;
  constructor(public bill:BillService,private http:HttpClient, private datePipe: DatePipe,
    public route:ActivatedRoute,public toastr: ToastrManager,public router: Router,
     @Inject(LOCAL_STORAGE)private storage: WebStorageService, private excelService:ExcelService) {
  this.Date = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
  this.route.params.subscribe(data=>{
      this.datas.origin_id=data['o_id'];
      this.datas.origin_client_id=data['c_id'];
      this.datas.from_date=data['f_date'];
      this.datas.to_date=data['t_date'];
      if (this.datas.to_date == "0000-00-00") {
      this.datas.to_date=this.Date;
    }
    if (this.datas.from_date == "0000-00-00") {
      this.datas.from_date=this.Date;
    }
    if (this.datas.origin_id == " " || this.datas.origin_id == null || this.datas.origin_id == undefined) {
    
    }
    else{
      console.log("1",this.datas.origin_id);
      this.getcus(this.datas.origin_id);

    }
    // this.get_origin_by_point();
      this.searchh();
    })
   }

    export():void {
     if (this.bill_export_list == null || this.bill_export_list == undefined || this.bill_export_list.length==0)
     {
       this.toastr.errorToastr('No Bill here!')
     }else{
       // this.print_report=this.data2;
       for (var i = 0; i < this.bill_export_list.length; i++) {
         this.bill_export_list[i].sum_amount=Math.round(this.bill_export_list[i].sum_amount);
       }
       // console.log("print",this.bill_export_list);
    this.excelService.exportAsExcelFile(this.bill_export_list, 'HAWB_stock_report');
    this.searchh();
      }
    }

   edit_date(data){
     this.edit_id=data.hawb_billingInvoice_no;
     // this.edit_data.billing_date=this.data.billing_date;
   }
   update(){
     this.edit_data.invoice=this.edit_id;
     this.bill.verify_tally(this.edit_data).subscribe(res=>{
       if (res['code']==200) {
         this.toastr.successToastr('Verify Success','success');
         this.searchh();
       }
     })
   }
    getbranch(){
  	this.bill.getBranch().subscribe(params=>{
      this.data=params['data'];
// console.log("list",this.data);
  })
}

  getcus(origin_client_id){
  	this.bill.getCus(origin_client_id).subscribe(params=>{
      this.data1=params['data'];
// console.log("list1",this.data1);

  })
}
print_prf(bill_data){
  this.pdf_bill_data = bill_data;

}
print() {
  console.log("pdf",this.pdf_bill_data);
      this.pdf_bill_data.remove_logo=this.r_logo;
      this.pdf_bill_data.remove_address=this.r_address;
      this.bill.getPdfP(this.pdf_bill_data).subscribe(params=>{
      this.data3=params;
// console.log("list3",this.data3);
window.open(this.data3.file_url)
      })
    }
  
  searchh(){
    if (this.datas.to_date == null || this.datas.to_date == undefined || this.datas.to_date =="") {
      this.datas.to_date=this.Date;
    }
    if (this.datas.from_date == null || this.datas.from_date == undefined || this.datas.from_date =="") {
      this.datas.from_date=this.Date;
    }
  	this.bill.getTally(this.datas).subscribe(params=>{
      this.data2=params['data'];
      this.tot_net_amount=0;
      for (var i = 0; i < this.data2.length; i++) {
        this.tot_net_amount = params['data'][i]['sum_amount'] - this.tot_net_amount + this.tot_net_amount + this.tot_net_amount;
      }
      this.tot_net_amount=this.tot_net_amount.toFixed(2);      if (this.data2.length==0 || this.data2.length==null) {
        this.toastr.warningToastr('No bills found','ALERT')
      }
  })
    this.bill.getbillexport(this.datas).subscribe(data=>{
      this.bill_export_list=data['data'];
    })
}
resett(){
	this.datas.origin_id='';
	this.datas.origin_client_id='';
    // this.datas.to_date='';
    // this.datas.from_date='';
    // this.searchh(this.datas);
}

get_origin_by_point(){
  this.bill.getOrigin_by_login(this.login_point_id).subscribe(data=>{
    // console.log("data",data)
    this.datas.origin_id=data['data'][0]['origin_id'];
    // console.log("o_id",this.datas.origin_id)
    this.getcus(this.datas.origin_id);
    this.searchh();
  })
}


  ngOnInit() {
    this.getbranch();
    if (this.datas.to_date == null || this.datas.to_date == undefined || this.datas.to_date =="") {
      this.datas.to_date=this.Date;
    }
    if (this.datas.from_date == null || this.datas.from_date == undefined || this.datas.from_date =="") {
      this.datas.from_date=this.Date;
    }
    if (this.datas.origin_client_id == null || this.datas.origin_client_id == undefined || this.datas.origin_client_id =="") {
      this.datas.origin_client_id="";
    }
    if (this.datas.origin_id == null || this.datas.origin_id == undefined || this.datas.origin_id =="") {
      this.datas.origin_id=this.datas.origin_id;
    }
    this.userid= this.storage.get("logdata");
    if (this.userid == null || this.userid == undefined || this.userid == "") {
      this.router.navigate(['login']);
    }
    this.log_name=this.userid.user_name;
    this.login_point_id=this.userid.point_id;
    if (this.log_name=="admin") {
      this.btn='1';
    }
    else{
      this.btn='2';
    }
    if (this.login_point_id == "1") {
      this.comboBox='1';
    }
    else{
      this.comboBox='2';
      this.get_origin_by_point();
    }
    
    // this.edit_data.billing_date=this.Date;
    // this.searchh();
  	// this.getbranch();
    // this.resett();
  }
}
