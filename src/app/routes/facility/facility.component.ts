import { Component, OnInit } from '@angular/core';
import { MasterServiceService } from '../../services/master-service.service';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';

@Component({
  selector: 'app-facility',
  templateUrl: './facility.component.html',
  styleUrls: ['./facility.component.scss']
})
export class FacilityComponent implements OnInit{

  tariffForm: FormGroup;
  tarifflist: any[] = [];
  selectedOption: string = 'another'; 
  Facility: any;
  isLoading = false;
  isLoadingg = false;
  facilityList: any;
  constructor(public http:HttpClientModule, public service:MasterServiceService,private fb: FormBuilder,
    public toastr: ToastrManager,
  ) { 
    this.tariffForm = this.fb.group({
     // zone: [''],
      facility: ['',Validators.required],
      FSC: ['',Validators.required],
      margin: ['',Validators.required],
      facility_id:[''],
    });
  }
  ngOnInit() {
   
   
    this.GetFacility();
  }
  GetFacility(){
    this.service.GetFacility().subscribe(data=>{
      this.Facility=data['data']
    })
  }
//   insertfacility() {
//     const item = { ip_facility: this.tariffForm.value.facility };
  

   
//       this.service.insertfacility(item).subscribe(response => {
//         console.log('Data Inserted', item);
//         this.Facility.push(item);
//          this.GetFacility();
       
//         this.toastr.successToastr('successfully!', 'Success',) 
   
        
//       });
//     //  this.toastr.errorToastr('Insert failed!', 'error',) 
   
//   }
populateForm(view){
  this.service.GetFacility().subscribe(data=>{
  console.log(view,'edit')
  console.log('dddddd',view.Location)
  this.tariffForm.controls['facility'].setValue(view.facility);
  this.tariffForm.controls['FSC'].setValue(view.fsc);
  this.tariffForm.controls['margin'].setValue(view.margin);
  this.tariffForm.controls['facility_id'].setValue(view.facility_id);
  //this.del = getalphabet.awb_id
  })
  
 
}
insertfacility() {
  this.isLoading = true;
  const item = { ip_facility: this.tariffForm.value.facility,
    ip_fsc: this.tariffForm.value.FSC,
    ip_margin: this.tariffForm.value.margin

   };
   if (!this.tariffForm.value.facility || this.tariffForm.value.facility.trim() === "") {
    this.toastr.warningToastr('Please Fill Facility');
    this.isLoading = false;
    return;
  }
  else if (!this.tariffForm.value.FSC || this.tariffForm.value.FSC.trim() === "") {
    this.toastr.warningToastr('Please Fill FSC');
    this.isLoading = false;
    return;
  }
 else if (!this.tariffForm.value.margin || this.tariffForm.value.margin.trim() === "") {
    this.toastr.warningToastr('Please Fill Margin');
    this.isLoading = false;
    return;
  }
 
  this.service.insertfacility(item).subscribe({
    next: (response) => {
    
      console.log('Data Inserted', item);
      this.Facility.push(item);
      this.GetFacility();
      this.toastr.successToastr('Inserted successfully!', 'Success');
      this.reset();
      this.isLoading = false;
    },
    error: (error) => {
      console.error('Insert failed', error);
      this.toastr.errorToastr('Insert failed!', 'Error');
      this.isLoading = false;
    }
  });
}
  
update_m_ds_facility() {
  this.isLoadingg = true;
  const item = { 
    ip_facility: this.tariffForm.value.facility,
    ip_fsc: this.tariffForm.value.FSC,
    ip_margin: this.tariffForm.value.margin,
    ip_facility_id : this.tariffForm.value.facility_id

   };
   
   if (!this.tariffForm.value.facility || this.tariffForm.value.facility.trim() === "") {
    this.toastr.warningToastr('Please Fill Facility');
    this.isLoadingg = false;
    return;
  }
  else if (!this.tariffForm.value.FSC || this.tariffForm.value.FSC.trim() === "") {
    this.toastr.warningToastr('Please Fill FSC');
    this.isLoadingg = false;
    return;
  }
 else if (!this.tariffForm.value.margin || this.tariffForm.value.margin.trim() === "") {
    this.toastr.warningToastr('Please Fill Margin');
    this.isLoadingg = false;
    return;
  }
  const duplicate = this.Facility.some(fac => 
    fac.facility.trim().toLowerCase() === item.ip_facility.toLowerCase() &&
    fac.facility_id !== item.ip_facility_id
  );

  if (duplicate) {
    this.toastr.errorToastr('Facility name already exists!');
    this.isLoadingg = false;
    return;
  }
  this.service.update_m_ds_facility(item).subscribe({
    next: (response) => {
      console.log('Data Updated', item);
      this.GetFacility();
      this.toastr.successToastr('Updated successfully!', 'Success');
      this.reset();
      this.isLoadingg = false;
    },
    error: (error) => {
      console.error('Update failed', error);
      this.toastr.errorToastr('Update failed!', 'Error');
      this.isLoadingg = false;
    }
  });
}

reset(){
  this.tariffForm.reset(); 
}

 }
