import { Component, OnInit, ViewChild } from '@angular/core';
import { BillService } from '../../../services/bill.service';
import * as XLSX from 'ts-xlsx';
import { Router } from "@angular/router";
import { ToastrManager } from 'ng6-toastr-notifications';

@Component({
  selector: 'app-irn-update',
  templateUrl: './irn-update.component.html',
  styleUrls: ['./irn-update.component.scss']
})
export class IrnUpdateComponent implements OnInit {

  resList: any;
  uploadSpinner: boolean;
  file: any;
  arrayBuffer: any;
  hawbArray: any;
  filereset: string;
  responseList: any;

  constructor(public service:BillService,private router: Router,public toastr: ToastrManager) {
   }

  ngOnInit() {
  }
  
  incomingfile(event)
  {
   this.resList=[]
   this.uploadSpinner = true
   this.file= event.target.files[0];
   if(this.file){
   this.Upload();
   }
  }
 
  Upload() {
   let fileReader = new FileReader();
     fileReader.onload = (e) => {
         this.arrayBuffer = fileReader.result;
         var data = new Uint8Array(this.arrayBuffer);
         var arr = new Array();
         for(var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
         var bstr = arr.join("");
         var workbook = XLSX.read(bstr, {type:"binary"});
         var first_sheet_name = workbook.SheetNames[0];
         var worksheet = workbook.Sheets[first_sheet_name];
         this.hawbArray=XLSX.utils.sheet_to_json(worksheet,{raw:false});
         console.log('hawbarray',this.hawbArray)
          this.uploadSpinner = false
     }
     fileReader.readAsArrayBuffer(this.file);
 }
 
 insertArray()
 {
   this.service.irnNoUpdate(this.hawbArray).subscribe(data=>{
     if(data)
     {
       this.resList = data['data']
       this.filereset=""
     }
     else
     {
       this.filereset=""
     }
     if (data['code'] == '200') {
      
      this.responseList = data['data']
      this.toastr.successToastr('Successfully Generate.', 'Success!');
     }
     else{
      this.toastr.errorToastr('Failed', data['data']);
     }
   })
 }
 

 downloadTemp(){
  window.open('assets/excel/invoice upload excel.xlsx')
 }

 refreshExcel()
 {
   this.filereset=""
   this.resList=""
 }
 
}
