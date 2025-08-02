import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { GenerateBillServiceService } from '../../../services/generate-bill-service.service';
import { BillService } from '../../../services/bill.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { ExcelService } from '../../../excel.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-e-invoice',
  templateUrl: './e-invoice.component.html',
  styleUrls: ['./e-invoice.component.scss']
})
export class EInvoiceComponent implements OnInit {

  data: any;
  data1: any;
  data2: any;
  userid: any;
  log_name: any;
  valForm: FormGroup;
  data3: any;
  datas = {
    origin_id: '',
    origin_client_id: '',
    to_date: undefined,
    from_date: undefined,
    payment: undefined
  }
  datas2: any;
  r_logo = false;
  r_address = false;
  pdf_bill_data = {
    remove_logo: undefined,
    remove_address: undefined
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
  tot_net_amount: any;
  paymentlist: any;
  btn_1: string;
  Arr:any
  downloadJsonHref: any;
  isChecked: any;
  report_ch:any
  constructor(public bill: BillService, private http: HttpClient, private datePipe: DatePipe,
    public route: ActivatedRoute, public toastr: ToastrManager, public router: Router, fb: FormBuilder,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, private excelService: ExcelService,
    private sanitizer: DomSanitizer) {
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
        this.datas.origin_id = ""
      }
      else {
        console.log("1", this.datas.origin_id);
        this.getcus(this.datas.origin_id);

      }
      // this.get_origin_by_point();

    })

    this.valForm = fb.group({
      "arr": [
        {
          "ItemList": []
        }]
    });
  }

  checkall(isChecked) {
    for (var i = 0; i < this.data2.length; i++) {
      this.data2[i].isChecked = isChecked;
    }
    isChecked = "";
  }

  export(): void {

    if (this.data2 == null || this.data2 == undefined || this.data2.length == 0) {
      this.toastr.errorToastr('No Bill here!')
    } else {
      this.Arr=[]
      this.valForm.value.arr.ItemList=[]
      this.report_ch = [];
      for (var i = 0; i < this.data2.length; i++) {
        if (this.data2[i].isChecked == true) {
          this.report_ch.push(this.data2[i]);
        }
      }
      for (let i = 0; i < this.report_ch.length; i++) {
        this.Arr=
          {
          "Version": "1.1",
          "TranDtls": {
            "TaxSch": "GST",
            "SupTyp": "B2B",
            "IgstOnIntra": "N",
            "RegRev": null,
            "EcmGstin": null
          },
          "DocDtls": {
            "Typ": "INV",
            "No": "",
            "Dt": ""
          },
          "SellerDtls": {
            "Gstin": "33AAHCB4477C1ZW",
            "LglNm": "Skydart",
            "TrdNm": null,
            "Addr1": "L4, THIRU VI KA INDUSTRAIAL , GUINDY",
            "Addr2": null,
            "Loc": "CHENNAI",
            "Pin": 600032,
            "Stcd": "33",
            "Ph": null,
            "Em": null
          },
          "BuyerDtls": {
            "Gstin": "33AAFCI6638E1ZO",
            "LglNm": "IBEST SERVICES AND MAINTENANCE PRIVATE LIMITED",
            "TrdNm": null,
            "Pos": "33",
            "Addr1": "VGN GAND HISTORIA , RISHIKA STREET , THIRUNEERMALAI",
            "Addr2": null,
            "Loc": "CHENNAI",
            "Pin": 600044,
            "Stcd": "33",
            "Ph": null,
            "Em": null
          },
          "ValDtls": {
            "AssVal": 140.00,
            "IgstVal": 0,
            "CgstVal": 12.60,
            "SgstVal": 12.60,
            "CesVal": 0,
            "StCesVal": 0,
            "Discount": 0,
            "OthChrg": 0,
            "RndOffAmt": 0,
            "TotInvVal": 165.00
          },
          "ItemList": [
            {
              "SlNo": "1",
              "PrdDesc": "COURIER SERVICES",
              "IsServc": "Y",
              "HsnCd": "996812",
              "Qty": 1,
              "Unit": "NOS",
              "UnitPrice": 140.00,
              "TotAmt": 140.00,
              "Discount": 0,
              "PreTaxVal": 0,
              "AssAmt": 140.00,
              "GstRt": 18,
              "IgstAmt": 0,
              "CgstAmt": 12.60,
              "SgstAmt": 12.60,
              "CesRt": 0,
              "CesAmt": 0,
              "CesNonAdvlAmt": 0,
              "StateCesRt": 0,
              "StateCesAmt": 0,
              "StateCesNonAdvlAmt": 0,
              "OthChrg": 0,
              "TotItemVal": 165.00
            }
          ]
        }
        this.Arr.DocDtls.No = this.report_ch[i]['hawb_billingInvoice_no']
        this.Arr.DocDtls.Dt = this.report_ch[i]['billing_date']
        this.Arr.ValDtls.AssVal = Number(this.report_ch[i]['total_amount'])
        this.Arr.ValDtls.CgstVal = Number(this.report_ch[i]['cgst'])
        this.Arr.ValDtls.SgstVal = Number(this.report_ch[i]['sgst'])
        this.Arr.ValDtls.IgstVal = Number(this.report_ch[i]['igst'])
        this.Arr.ValDtls.TotInvVal = Number(this.report_ch[i]['total_sum_amt'])
        this.Arr.ItemList[0].UnitPrice = Number(this.report_ch[i]['total_amount'])
        this.Arr.ItemList[0].TotAmt = Number(this.report_ch[i]['total_amount'])
        this.Arr.ItemList[0].IgstAmt = Number(this.report_ch[i]['igst'])
        this.Arr.ItemList[0].CgstAmt = Number(this.report_ch[i]['cgst'])
        this.Arr.ItemList[0].SgstAmt = Number(this.report_ch[i]['sgst'])
        this.Arr.ItemList[0].TotItemVal = Number(this.report_ch[i]['total_sum_amt'])
        this.Arr.ItemList[0].AssAmt = Number(this.report_ch[i]['total_amount'])
        this.Arr.BuyerDtls.Gstin = this.report_ch[i]['GST_No']
        this.Arr.BuyerDtls.LglNm = this.report_ch[i]['client_name']
        this.Arr.BuyerDtls.Addr1 = this.report_ch[i]['address1']
        this.Arr.BuyerDtls.Pos = this.report_ch[i]['GST_No'].substring(0,2)
        this.Arr.BuyerDtls.Loc = this.report_ch[i]['consignor_city']
        this.Arr.BuyerDtls.Pin = Number(this.report_ch[i]['consignor_postal_code'])
        this.Arr.BuyerDtls.Stcd = this.report_ch[i]['GST_No'].substring(0,2)
        this.valForm.value.arr.ItemList.push(this.Arr)
      }
      // console.log(this.valForm.value)

      // const data = [{ foo: 'foo'}, { bar: 'bar' }]
      // const fileName = 'download'
      // const exportType = 'json'

      // exportFromJSON({ data, fileName, exportType })

      let exportData = this.valForm.value.arr.ItemList;
      return saveAs(
        new Blob([JSON.stringify(exportData, null, 2)], { type: 'JSON' }), 'E-Invoice.json'
      )

      // var theJSON = JSON.stringify(this.valForm.value.arr.ItemList);
      // var uri = this.sanitizer.bypassSecurityTrustUrl("data:text/json;charset=UTF-8," + encodeURIComponent(theJSON));
      // this.downloadJsonHref = uri;
      // console.log(this.downloadJsonHref)

    }
  }

  edit_date(data) {
    this.edit_id = data.id;
    // this.edit_data.billing_date=this.data.billing_date;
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
      // console.log("list",this.data);
    })
  }

  getcus(origin_client_id) {
    this.bill.getCus(origin_client_id).subscribe(params => {
      this.data1 = params['data'];
      // console.log("list1",this.data1);

    })
  }
  print_prf(bill_data) {
    this.pdf_bill_data = bill_data;

  }

  searchh() {
    if (this.datas.to_date == null || this.datas.to_date == undefined || this.datas.to_date == "") {
      this.datas.to_date = this.Date;
    }
    if (this.datas.from_date == null || this.datas.from_date == undefined || this.datas.from_date == "") {
      this.datas.from_date = this.Date;
    }
    this.bill.getTab(this.datas).subscribe(params => {
      this.data2 = params['data'];
      this.tot_net_amount = 0;
      for (var i = 0; i < this.data2.length; i++) {
        this.tot_net_amount = params['data'][i]['sum_amount'] - this.tot_net_amount + this.tot_net_amount + this.tot_net_amount;
      }
      this.tot_net_amount = this.tot_net_amount.toFixed(2); if (this.data2.length == 0 || this.data2.length == null) {
        this.toastr.warningToastr('No bills found', 'ALERT')
      }
      for (var i = 0; i < this.data2.length; ++i) {
        this.data2[i].isChecked = true;
      }
    })
    // this.bill.getbillexportEInvoice(this.datas).subscribe(data => {
    //   this.bill_export_list = data['data'];
    // })
  }
  resett() {
    // this.datas.origin_id='';
    this.datas.origin_client_id = '';
    // this.datas.to_date='';
    // this.datas.from_date='';
    // this.searchh(this.datas);
  }
  payment_list() {
    this.bill.get_payment().subscribe(params => {
      this.paymentlist = params.data;
    });
  }
  get_origin_by_point() {
    this.bill.getOrigin_by_login(this.login_point_id).subscribe(data => {
      // console.log("data",data)
      this.datas.origin_id = data['data'][0]['origin_id'];
      // console.log("o_id",this.datas.origin_id)
      this.getcus(this.datas.origin_id);
      this.searchh();
    })
  }


  ngOnInit() {
    this.getbranch();
    this.payment_list();
    if (this.datas.to_date == null || this.datas.to_date == undefined || this.datas.to_date == "") {
      this.datas.to_date = this.Date;
    }
    if (this.datas.from_date == null || this.datas.from_date == undefined || this.datas.from_date == "") {
      this.datas.from_date = this.Date;
    }
    if (this.datas.origin_client_id == null || this.datas.origin_client_id == undefined || this.datas.origin_client_id == "") {
      this.datas.origin_client_id = "";
    }
    if (this.datas.origin_id == null || this.datas.origin_id == undefined || this.datas.origin_id == "") {
      this.datas.origin_id = this.datas.origin_id;
    }

    this.userid = this.storage.get("logdata");
    if (this.userid == null || this.userid == undefined || this.userid == "") {
      this.router.navigate(['login']);
    }
    this.log_name = this.userid.user_name;
    this.login_point_id = this.userid.point_id;
    if (this.log_name == "admin") {
      this.btn = '1';
    }
    else {
      this.btn = '2';
    }
    if (this.userid.user_id == '19') {
      this.btn_1 = '1'
    }
    else {
      this.btn_1 = '2'
    }
    if (this.login_point_id == "1") {
      this.comboBox = '1';
    }
    else {
      this.comboBox = '2';
      this.get_origin_by_point();
    }

    this.edit_data.billing_date = this.Date;
    this.searchh();
    this.isChecked = true;
    // this.getbranch();
    // this.resett();

  }
}
