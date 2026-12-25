package com.pscode.nourish_now.controller;

import com.pscode.nourish_now.entity.TemporaryMealBookingDetails;
import com.pscode.nourish_now.service.TemporaryMealBookingDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("temporary-meal-details")
public class TemporaryMealBookingDetailsController {

    @Autowired
    private TemporaryMealBookingDetailsService bookingDetailsService;

    @PostMapping("add-temporary-data")
    public ResponseEntity<?> addTemporaryData(@RequestBody TemporaryMealBookingDetails temporaryMealBookingDetails,
                                               Authentication authentication) {
        return bookingDetailsService.saveTempMeal(temporaryMealBookingDetails, authentication);
    }

    @GetMapping("get-all-meal")
    public ResponseEntity<?> getAllMealBookingDetails() {
        return bookingDetailsService.getAllTemporaryMealDetails();
    }

    @GetMapping("get-hotel-booked-meal/{id}")
    public ResponseEntity<?> getHotelBookingDetails(@PathVariable("id") Long id,
                                                    Authentication authentication) {
        return bookingDetailsService.getHotelBooking(id, authentication);
    }

    @GetMapping("get-ngo-booked-meal/{id}")
    public ResponseEntity<?> getNgoBookingDetails(@PathVariable("id") Long id,
                                                  Authentication authentication) {
        return bookingDetailsService.getNgoBooking(id, authentication);
    }

    @GetMapping("approve-food/{tmdId}")
    public ResponseEntity<?> approveFood(@PathVariable("tmdId") Long tmdId,
                                         Authentication authentication) {
        return bookingDetailsService.approveBooking(tmdId, authentication);
    }

    @GetMapping("reject-food/{tmdId}")
    public ResponseEntity<?> rejectFood(@PathVariable("tmdId") Long tmdId,
                                        Authentication authentication) {
        return bookingDetailsService.rejectBooking(tmdId, authentication);
    }


}
