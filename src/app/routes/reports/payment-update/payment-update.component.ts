import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { BillService } from '../../../services/bill.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { ExcelService } from '../../../excel.service';
import { GenerateBillServiceService } from '../../../services/generate-bill-service.service'
import { PopupManager } from 'ng6-popup-boxes';
@Component({
  selector: 'app-payment-update',
  templateUrl: './payment-update.component.html',
  styleUrls: ['./payment-update.component.scss']
})
export class PaymentUpdateComponent implements OnInit {

  data: any;
   data1: any;
   data2: any;
   userid: any;
   log_name: any;
   data3: any;
   invoice_no: any;
   datas = {
     origin_id: undefined,
     origin_client_id: undefined,
     to_date: undefined,
     from_date: undefined,
     flag: undefined,
    //  flag: undefined
   }
   datas2: any;
   r_logo = false;
   r_address = false;
   pdf_bill_data = {
     customerId: undefined,
     billNo: undefined,
     invoiceDate: undefined,
     from_date:undefined,
     to_date:undefined
   }
 
    billingPdf123={
     "billno":undefined,
     "flag1":"2",
     "flag":"1",
     "flag2":"3",
     "bill_from_date":"",
     "bill_to_date":""
 
   }  
   
   myDate = new Date();
   Date: any;
   o_id: any;
   c_id: any;
   f_date: any;
   t_date: any;
   edit_id: any;
   btn: any;
   comboBox: any;
   login_point_id: any;
   edit_data = {
     id: undefined,
     billing_date: undefined
   }
   excel_data: any = [];
   print_report: any;
   bill_export_list: any;
   comboBox_cus
   tot_net_amount: any;
   customerlist: any
   cgst: number
   sgst: number
   orgList: any;
   valFnn: any;
   org_idd: any;
   valFnnn: any;
   orgin_clientid: any;
   client_name: any;
   invoice_noo: any;
   constructor(public popupManager: PopupManager,public bill: BillService, private http: HttpClient, public service: GenerateBillServiceService, private datePipe: DatePipe,
     public route: ActivatedRoute, public toastr: ToastrManager, public router: Router,
     @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService) {
     this.Date = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
     this.route.params.subscribe(data => {
       this.datas.origin_id = data['o_id'];
       this.datas.origin_client_id = data['c_id'];
       this.datas.from_date = data['f_date'];
       this.datas.to_date = data['t_date'];
       if (this.datas.to_date == "0000-00-00") {
         this.datas.to_date = this.Date;
       }
       if (this.datas.from_date == "0000-00-00") {
         this.datas.from_date = this.Date;
       }
       if (this.datas.origin_id == " " || this.datas.origin_id == null || this.datas.origin_id == undefined) {
 
       }
       else {
        
         this.getcus(this.datas.origin_id);
 
       }
       // this.get_origin_by_point();
       this.searchh();
     })
   }
 
   export(): void {
     if (this.bill_export_list == null || this.bill_export_list == undefined || this.bill_export_list.length == 0) {
       this.toastr.errorToastr('No Bill here!')
     } else {
       // this.print_report=this.data2;
       for (var i = 0; i < this.bill_export_list.length; i++) {
         this.bill_export_list[i].sum_amount = Math.round(this.bill_export_list[i].sum_amount);
       }
       // console.log("print",this.bill_export_list);
       this.excelService.exportAsExcelFile(this.bill_export_list, 'HAWB_stock_report');
       this.searchh();
     }
   }
 
   getOrg() {
     this.service.getOrg().subscribe(branch => {
       this.orgList = branch['data'];
     })
   }
   update() {
     this.edit_data.id = this.edit_id;
     this.bill.upadte_date(this.edit_data).subscribe(res => {
       if (res['code'] == 200) {
         this.toastr.successToastr('Date update success', 'success');
         this.searchh();
       }
     })
   }
 
   getbranch() {
     this.bill.getBranch().subscribe(params => {
       this.data = params['data'];
       console.log(' this.data ', this.data )
     })
   }
   change_branch(value){
   
     
   this.valFnn = this.data.filter(d=>d.origin_name == value)
  this.org_idd =  this.valFnn[0].origin_id;
   
   }
   change_client(valuee){
     console.log('value',valuee)
     this.valFnnn = this.customerlist.filter(e=>e.client_name == valuee)
     console.log('this.valFnnn', this.valFnnn)
     this.orgin_clientid = this.valFnnn[0].origin_client_id;
     this.client_name =this.valFnnn[0].client_name
     console.log('org_id',this.valFnnn[0].origin_client_id)
     // this.org_cus =  this.valFnn[0].origin_id;
   }
   getcus(origin_client_id) {
     origin_client_id = this.org_idd
     this.bill.getCus(origin_client_id).subscribe(params => {
       this.data1 = params['data'];
     })
   }
   print_prf(bill_data) {
     this.pdf_bill_data.customerId = bill_data.client_id;
     this.pdf_bill_data.billNo = bill_data.hawb_billingInvoice_no;
 this.billingPdf123.billno=bill_data.hawb_billingInvoice_no;
     this.pdf_bill_data.invoiceDate = bill_data.billing_date;
 
     this.invoice_noo =  bill_data.hawb_billingInvoice_no
   }
   printL() {
     this.bill.getPdfL(this.pdf_bill_data).subscribe(params => {
       this.data3 = params;
       window.open(this.data3.file_url)
     })
   }
   printP1() {
 
     // this.pdf_bill_data.customerId = this.pdf_bill_data.customerId,
     // this.pdf_bill_data.billNo=this.invoice_noo,
     // this.pdf_bill_data.invoiceDate= this.Date,
     // this.pdf_bill_data.from_date=this.Date,
     // this.pdf_bill_data.to_date=this.Date
    
     this.bill.getPdfSpring(this.billingPdf123).subscribe(params => {
 
 console.log('this.pdf_bill_data',this.pdf_bill_data)
 
       this.data3 = params;
       window.open('http://65.0.1.125:8080/ExportFiles/' + this.data3.message)
     })
   }
   printP(data,data1) {
 
     // this.pdf_bill_data.customerId = this.pdf_bill_data.customerId,
     // this.pdf_bill_data.billNo=this.invoice_noo,
     // this.pdf_bill_data.invoiceDate= this.Date,
     // this.pdf_bill_data.from_date=this.Date,
     // this.pdf_bill_data.to_date=this.Date
     this.billingPdf123.flag2=data;
     this.billingPdf123.billno=data1.hawb_billingInvoice_no;
     this.billingPdf123.bill_from_date=String(data1.bills_from_date).replace(/\//g, '-');
     this.billingPdf123.bill_to_date=String(data1.bills_to_date).replace(/\//g, '-');
     this.bill.getPdfSpring(this.billingPdf123).subscribe(params => {
 
 console.log('this.pdf_bill_data',this.pdf_bill_data)
 
       this.data3 = params;
       window.open('http://13.202.251.155:8080/ExportFiles/' + this.data3.message)
     })
   }
   download_excel() {
 
     var f_data =
     {
       customerName: this.pdf_bill_data.customerId,
       hawb_bilingInvoice_no: this.pdf_bill_data.billNo
     }
     this.bill.getPdfExcel(f_data).subscribe(params => {
       this.data3 = params;
       window.open('http://65.0.1.125:8080/ExportFiles/' + this.data3.message)
     })
   }
   excel(data){
     const no={
       billno:data
     }
     this.bill.getExcel(no).subscribe(params => {
       this.data3 = params;
       window.open('http://13.202.251.155:8080/ExportFiles/' + this.data3.message)
     })
 
   }
   searchh() {
     if(this.org_idd){
       this.datas.origin_id = this.org_idd;
 
     }else{
       this.datas.origin_id=-1;
     }
     if(this.orgin_clientid){
       this.datas.origin_client_id = this.orgin_clientid;
 
     }else{
       this.datas.origin_client_id =-1
     }
  
     if (this.datas.to_date == null || this.datas.to_date == undefined || this.datas.to_date == "") {
       this.datas.to_date = this.Date;
     }
     if (this.datas.from_date == null || this.datas.from_date == undefined || this.datas.from_date == "") {
       this.datas.from_date = this.Date;
     }
     if (this.datas.flag == null || this.datas.flag == undefined || this.datas.flag == "") {
      this.datas.flag = '1';
    }
    if (this.datas.flag == null || this.datas.flag == undefined || this.datas.flag == "") {
      this.datas.flag = '1';
    }
     
 
     this.bill.getTabInterPayment(this.datas).subscribe(params => {
      if(params['data']){
        if(params['data'].length>0){
          this.data2 = params['data']
          this.data2 = params['data'].map(d => ({
            ...d,
            total_amount: d.sum_amount
          }));
          // this.tot_net_amount = 0;
          // for (var i = 0; i < this.data2.length; i++) {
          //   this.tot_net_amount = params['data'][i]['sum_amount'] - this.tot_net_amount + this.tot_net_amount + this.tot_net_amount;
          // }
          // this.tot_net_amount = this.tot_net_amount.toFixed(2); if (this.data2.length == 0 || this.data2.length == null) {
          //   this.toastr.warningToastr('No bills found', 'ALERT')
          // }
        }
      }
     
     
     })
     this.bill.getbillexport(this.datas).subscribe(data => {
       this.bill_export_list = data['data'];
     })
   }
   resett() {
     this.datas.origin_id = '';
     this.datas.origin_client_id = '';
     // this.datas.to_date='';
     // this.datas.from_date='';
     // this.searchh(this.datas);
   }
 
   get_origin_by_point() {
     this.bill.getOrigin_by_login(this.login_point_id).subscribe(data => {
      if(data['data'].length >0 ){
        this.datas.origin_id = data['data'][0]['origin_id'];
        this.getcus(this.datas.origin_id);
        this.searchh();
      }
     
     })
   }
   calculateBalance(list2: any) {
    // Convert all values to numbers and ensure they are not NaN or undefined
    const totalAmount = Number(list2.total_amount) || 0;
    const paidAmount = Number(list2.paid_amount) || 0;
    const otherDeduction = Number(list2.other_deduction) || 0;
    const taxDeduction = Number(list2.tax_deduction) || 0;
    const roundOff = Number(list2.round_off) || 0;
  
    // Calculate balance amount
    list2.balance_amount = Number(totalAmount - (paidAmount + otherDeduction + taxDeduction + roundOff)).toFixed(2);
    
  }
  BalanceRateUpdate(list2){
    this.bill.sp_update_o_ac_hawb_billing_paid_unpaid_status(list2).subscribe(data=>{
      if(data['code']==200){
        this.toastr.successToastr('Rate Upated Successfully')
      }
    })
  }
  
   origin_id=[]
   customer_list_by_org(org, br) {
     br = this.origin_id
     if (org && br) {
       this.service.customer_list_by_org(org, br).subscribe(params => {
         this.customerlist = params['data'];
       })
     }
   }
 
   geteditinvoice(data) {
     this.edit_id = data.id
   }
 
   ngOnInit() {
     this.getOrg()
     this.getbranch();
     // this.getcustomer();
     if (this.datas.to_date == null || this.datas.to_date == undefined || this.datas.to_date == "") {
       this.datas.to_date = this.Date;
     }
     if (this.datas.from_date == null || this.datas.from_date == undefined || this.datas.from_date == "") {
       this.datas.from_date = this.Date;
     }
     if (this.datas.origin_id == null || this.datas.origin_id == undefined || this.datas.origin_id == "") {
       this.datas.origin_id = this.datas.origin_id;
     }
     this.userid = JSON.parse(sessionStorage.getItem("logdata"))
     if (this.userid) {
       if (this.userid == null || this.userid == undefined || this.userid == "") {
         this.router.navigate(['login']);
       }
       this.log_name = this.userid.user_name;
       this.login_point_id = this.userid.point_id;
       this.datas.origin_client_id = this.userid.origin_client_id
       if (this.log_name == "admin") {
         this.btn = '1';
         this.comboBox_cus = '1';
         this.get_origin_by_point();
       }
       else {
         this.btn = '2';
       }
       if (this.login_point_id == "1") {
         this.get_origin_by_point();
         this.comboBox = '1';
       }
       else if (this.userid.user_type == 3) {
         this.comboBox_cus = '1';
         this.get_origin_by_point();
       }
       else {
         this.comboBox = '2';
       }
     }
     else {
       this.router.navigate(['login']);
     }
     this.edit_data.billing_date = this.Date;
     this.cgst = 9
     this.sgst = 9
   }
   Delete(data){
     this.popupManager.open('Delete', 'Do you really want to this item?',
       {
         width: '300px',
         closeOnOverlay: false,
         animate: 'scale',
         actionButtons:
           [
             {
               text: 'Yes',
               buttonClasses: 'btn-ok',
               onAction: () => {
                 this.service.DeleteBill_new(data).subscribe(data=>{
                   if(data['data'][0][0]=='DELETED'){
                     this.toastr.successToastr('Deleted Successfully')
                     this.searchh()
                   }else{
                     this.toastr.errorToastr('Failed')
                   }
                 },error=>{
                   this.toastr.errorToastr('Failed')
 
                 })
               
                 return true;
               }
             },
             {
               text: 'No',
               buttonClasses: 'btn-cancel',
               onAction: () => {
                 return false;
               }
             }
           ],
 
       });
   }
   
 }