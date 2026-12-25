package com.pscode.nourish_now.service;


import com.pscode.nourish_now.entity.History;
import com.pscode.nourish_now.entity.TemporaryMealBookingDetails;
import com.pscode.nourish_now.enums.MealBookingStatus;
import com.pscode.nourish_now.repository.TemporaryMealBookingDetailsRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.security.core.Authentication;
import com.pscode.nourish_now.entity.Users;
import com.pscode.nourish_now.enums.UserRole;
import com.pscode.nourish_now.entity.AvailableFood;

import java.util.List;

import static java.util.stream.Collectors.toList;


@Service
public class TemporaryMealBookingDetailsService {

    @Autowired
    private TemporaryMealBookingDetailsRepository mealDetailsRepository;

    @Autowired
    private AvailableFoodService availableFoodService;

    @Autowired
    private HistoryService historyService;

    @Autowired
    private  UserService userService;

    private List<TemporaryMealBookingDetails> mealDetailsList;

    private Logger logger = LoggerFactory.getLogger(TemporaryMealBookingDetailsService.class);

    public ResponseEntity<?> getAllTemporaryMealDetails() {
        mealDetailsList = mealDetailsRepository.findAll();
        return new ResponseEntity<>(mealDetailsList, HttpStatus.OK);
    }

    public ResponseEntity<?> getHotelBooking(Long hotelId, Authentication authentication) {
        Users currentUser = userService.fetchByUsername(authentication.getName());
        if (currentUser == null || !currentUser.getId().equals(hotelId)
                || !currentUser.getRole().equals(UserRole.HOTEL)) {
            return new ResponseEntity<>("Forbidden", HttpStatus.FORBIDDEN);
        }
        mealDetailsList = mealDetailsRepository.findAll().stream()
                .filter(available -> available.getFood().getHotelUsers().getId().equals(hotelId))
                .collect(toList());

        if (!mealDetailsList.isEmpty()) {
            return new ResponseEntity<>(mealDetailsList, HttpStatus.OK);
        }
        return new ResponseEntity<>("No Data Found!!", HttpStatus.NOT_FOUND);
    }

    public ResponseEntity<?> getNgoBooking(Long ngoId, Authentication authentication) {
        Users currentUser = userService.fetchByUsername(authentication.getName());
        if (currentUser == null || !currentUser.getId().equals(ngoId)
                || !currentUser.getRole().equals(UserRole.NGO)) {
            return new ResponseEntity<>("Forbidden", HttpStatus.FORBIDDEN);
        }
        mealDetailsList = mealDetailsRepository.findAll().stream()
                .filter(ngo -> ngo.getNgoUsers().getId().equals(ngoId))
                .collect(toList());
        if (!mealDetailsList.isEmpty()) {
            return new ResponseEntity<>(mealDetailsList, HttpStatus.OK);
        }
        return new ResponseEntity<>("No Record Found!!", HttpStatus.NOT_FOUND);
    }

    public ResponseEntity<?> saveTempMeal(TemporaryMealBookingDetails temporaryMealBookingDetails,
                                          Authentication authentication) {
        Users currentNgo = userService.fetchByUsername(authentication.getName());
        if (currentNgo == null || !currentNgo.getRole().equals(UserRole.NGO)) {
            return new ResponseEntity<>("Forbidden", HttpStatus.FORBIDDEN);
        }
        if (temporaryMealBookingDetails.getFood() == null
                || temporaryMealBookingDetails.getFood().getAId() == null) {
            return new ResponseEntity<>("Food is required", HttpStatus.BAD_REQUEST);
        }
        AvailableFood food = availableFoodService.findFoodById(
                temporaryMealBookingDetails.getFood().getAId());
        if (food == null) {
            return new ResponseEntity<>("Food not found", HttpStatus.NOT_FOUND);
        }
        temporaryMealBookingDetails.setMealBookingStatus(MealBookingStatus.HOLDING);
        temporaryMealBookingDetails.setNgoUsers(currentNgo);
        temporaryMealBookingDetails.setFood(food);
        if (mealDetailsRepository.save(temporaryMealBookingDetails) != null) {
            logger.info("in if Condition!!");
            return new ResponseEntity<>("Data Inserted Successfully!!", HttpStatus.CREATED);
        }
        return new ResponseEntity<>("Something went wrong", HttpStatus.INTERNAL_SERVER_ERROR);
    }

    public ResponseEntity<?> approveBooking(Long tmdId, Authentication authentication) {
        TemporaryMealBookingDetails details = mealDetailsRepository.findByTmdId(tmdId);
        Users currentHotel = userService.fetchByUsername(authentication.getName());
        if (details == null) {
            return new ResponseEntity<>("Booking not found", HttpStatus.NOT_FOUND);
        }
        if (currentHotel == null
                || !currentHotel.getId().equals(details.getFood().getHotelUsers().getId())
                || !currentHotel.getRole().equals(UserRole.HOTEL)) {
            return new ResponseEntity<>("Forbidden", HttpStatus.FORBIDDEN);
        }
        logger.debug("Approving booking details: {}", details);
        if (details != null) {
            History history = new History();
            history.setHotelUsers(details.getFood().getHotelUsers());
            history.setNgoUsers(details.getNgoUsers());
            history.setTypeOfProviding(details.getFood().getTypeOfProviding());
            History sendToUserHistory = historyService.saveHistory(history);
                if (sendToUserHistory != null) {
                    logger.debug("Saved history: {}", history);
                    logger.info("History Record Inserted Successfully!!!");
                if (mealDetailsRepository.deleteByTmdId(tmdId)>0) {
                    logger.info("Temporary Meal record Deleted Successfully!!!");
                    if ((availableFoodService.deleteAvailableFood(details.getFood().getAId())) > 0) {
                        logger.info("Available Food record Deleted Successfully!!!");
                        return new ResponseEntity<>(sendToUserHistory,HttpStatus.FOUND);
                    }
                }
            }
        }
                return new ResponseEntity<>("Something Went Wrong!!!",HttpStatus.INTERNAL_SERVER_ERROR);
    }

    public ResponseEntity<?> rejectBooking(Long tmdId, Authentication authentication) {
        TemporaryMealBookingDetails details = mealDetailsRepository.findByTmdId(tmdId);
        Users currentHotel = userService.fetchByUsername(authentication.getName());
        if (details == null) {
            return new ResponseEntity<>("Booking not found", HttpStatus.NOT_FOUND);
        }
        if (currentHotel == null
                || !currentHotel.getId().equals(details.getFood().getHotelUsers().getId())
                || !currentHotel.getRole().equals(UserRole.HOTEL)) {
            return new ResponseEntity<>("Forbidden", HttpStatus.FORBIDDEN);
        }
        if (mealDetailsRepository.deleteByTmdId(tmdId) > 0) {
            return new ResponseEntity<>("Rejected and removed", HttpStatus.OK);
        }
        return new ResponseEntity<>("Something Went Wrong!!!",HttpStatus.INTERNAL_SERVER_ERROR);
    }


}
