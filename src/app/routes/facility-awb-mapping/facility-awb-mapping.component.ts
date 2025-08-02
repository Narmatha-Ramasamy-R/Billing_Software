import { Component, OnInit } from '@angular/core';
import { MasterServiceService } from '../../services/master-service.service';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';

@Component({
  selector: 'app-facility-awb-mapping',
  templateUrl: './facility-awb-mapping.component.html',
  styleUrls: ['./facility-awb-mapping.component.scss']
})

export class FacilityAwbMappingComponent implements OnInit {
  mappingform: FormGroup;
  tarifflist: any[] = [];
  selectedOption: string = 'another'; 
  Facility: any;
  awbdata: any;
  awbfacilitydata: any;
  isLoading = false;
  isLoadingg = false;
  constructor(public http:HttpClientModule, public service:MasterServiceService,private fb: FormBuilder,
    public toastr: ToastrManager) {
      this.mappingform = this.fb.group({
        awb: [''],
         facility: [''],
         Map_id:['']
         

       });
     }

  ngOnInit() {
    this.GetFacility()
      this.getawbtype()
    this.getfacilityawb()
  }
  GetFacility(){
    this.service.GetFacility().subscribe(data=>{
      this.Facility=data['data']
    })
  }
  getawbtype(){
    this.service.getawbtype().subscribe(data=>{
      this.awbdata=data['data'];
    })

  }

  getfacilityawb(){
    this.service.getfaclityawb().subscribe(data=>{
      this.awbfacilitydata=data['data'];
    })

  }
  populateForm(view){
    this.service.getfaclityawb().subscribe(data=>{
    console.log(view,'edit')
    console.log('dddddd',view.Location)
    this.mappingform.controls['facility'].setValue(view.FACILITY);
    this.mappingform.controls['awb'].setValue(view.AWB_ID);
    this.mappingform.controls['Map_id'].setValue(view.Map_id);
    
    //this.del = getalphabet.awb_id
    })
    
   
  }
  // insertfacility() {
  //   const item = {
  //      ip_facility_name: this.mappingform.value.facility,
  //     ip_awb_type_id : this.mappingform.value.awb

  //   };
  
    
  //     this.service.insertfacilitymapping(item).subscribe(response => {
  //       console.log('Data Inserted', item);
  //       this.awbfacilitydata.push(item);
  //        this.getfacilityawb();
       
  //       this.toastr.successToastr('successfully!', 'Success',) 
   
        
  //     });
  //    // this.toastr.errorToastr('Insert failed!', 'error',) 
    
  // }
  insertfacility() {
    this.isLoading = true;
    const item = {
      ip_facility_name: this.mappingform.value.facility,
      ip_awb_type_id: this.mappingform.value.awb
    };
  
    this.service.insertfacilitymapping(item).subscribe((response: any) => {
      console.log('API Response:', response); 
  
    
      if (response && response['MAPPING ALREADY EXISTS']) {
        this.toastr.errorToastr(response['MAPPING ALREADY EXISTS'], 'Error');
        this.isLoading = false;
      } else {
        this.toastr.successToastr('Inserted successfully!', 'Success');
        this.awbfacilitydata.push(item);
        this.getfacilityawb();
        this.isLoading = false;
        this.reset()
      }
    }, error => {
      this.toastr.errorToastr('Insert failed!', 'Error');
      this.isLoading = false;
    });
  }
  
  
  
  
  updatefacilitymapping() {
    this.isLoadingg = true;
    const item = { 
      ip_facility_name: this.mappingform.value.facility,
      ip_awb_type_id: this.mappingform.value.awb,
      ip_map_id: this.mappingform.value.Map_id,
    };
  
    this.service.updatefacilitymapping(item).subscribe({

      next: (response:any) => {
        if (response && response['MAPPING ALREADY EXISTS']) {
          this.toastr.errorToastr(response['MAPPING ALREADY EXISTS'], 'Error');
          this.isLoadingg = false;
        }
        else{
        console.log('Data Updated', item);
        this.getfacilityawb();
        this.toastr.successToastr('Updated successfully!', 'Success');
        this.isLoadingg = false;
        this.reset()
        }
      },
    
      error: (error) => {
        console.error('Update failed', error);
        this.toastr.errorToastr('Update failed!', 'Error');
        this.isLoadingg = false;
      }
    });
  }
  
  
  
  // updatefacilitymapping() {
  //   const item = { 
  //     ip_facility_name: this.mappingform.value.facility,
  //     ip_awb_type_id : this.mappingform.value.awb,
  //     ip_map_id : this.mappingform.value.Map_id,

  //   };
  

   
  //     this.service.updatefacilitymapping(item).subscribe(response => {
  //       console.log('Data Inserted', item);
       
  //        this.getfacilityawb();
       
  //       this.toastr.successToastr('successfully!', 'Success',) 
   
        
  //     });
  //     this.toastr.errorToastr('Insert failed!', 'error',) 
   
  // }
  reset(){
    this.mappingform.reset(); 
  }
}
